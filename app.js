/**
 * Technorama "Plantoid" Main Application Controller
 *
 * Connects the Blockly graphical programming interface, real-time JavaScript
 * code generator, async execution engine, and the 22-branch / 476-pixel
 * virtual Plantoid LED tree.
 */

(function () {
  // 1. Initialize the Virtual Plantoid LED Tree
  const treeCanvas = document.getElementById('treeCanvas');
  const tree = new PlantoidTree(treeCanvas);

  // 2. Register custom Plantoid Blockly blocks & Zelos theme
  registerPlantoidBlocks();

  const plantoidTheme = Blockly.Theme.defineTheme('plantoid_dark', {
    base: Blockly.Themes.Zelos,
    componentStyles: {
      workspaceBackgroundColour: '#272b30',
      flyoutBackgroundColour: '#696e74',
      flyoutForegroundColour: '#ffffff',
      flyoutOpacity: 0.96,
      scrollbarColour: '#525861',
      scrollbarOpacity: 0.6
    },
    fontStyle: {
      family: 'Segoe UI, Roboto, Helvetica, Arial, sans-serif',
      weight: 'bold',
      size: 12
    }
  });

  // Initialize Blockly workspace with a hidden single-flyout toolbox
  const blocklyDiv = document.getElementById('blocklyDiv');
  const workspace = Blockly.inject(blocklyDiv, {
    renderer: 'zelos',
    theme: plantoidTheme,
    media: 'https://unpkg.com/blockly@9.3.3/media/',
    toolbox: '<xml id="toolbox" style="display:none"><block type="plantoid_display"></block></xml>',
    trashcan: true,
    maxTrashcanContents: 0,
    zoom: {
      controls: false,
      wheel: true,
      startScale: 0.88,
      maxScale: 1.5,
      minScale: 0.4,
      scaleSpeed: 1.1
    },
    move: {
      scrollbars: true,
      drag: true,
      wheel: true
    }
  });

  // Disable clicking the wastebin / recovering deleted blocks from the trashcan
  if (workspace.trashcan) {
    workspace.trashcan.openFlyout = function () {};
    workspace.trashcan.onClick = function () {};
    workspace.trashcan.empty = function () {
      this.contents_ = [];
    };
  }

  // Configure the workspace's flyout to behave like a category flyout
  const flyout = workspace.getFlyout();
  if (flyout) {
    flyout.autoClose = true;
    flyout.hide();
  }

  function ensureDefaultVariables() {
    const existing = workspace.getAllVariables();
    const names = new Set(existing.map((v) => v.name));
    if (!names.has('x')) workspace.createVariable('x', null, 'var_x');
    if (!names.has('y')) workspace.createVariable('y', null, 'var_y');
    if (!names.has('z')) workspace.createVariable('z', null, 'var_z');
  }

  ensureDefaultVariables();

  // Register callback for "Create variable..." button in VARIABLES flyout
  workspace.registerButtonCallback('CREATE_PLANTOID_VAR', () => {
    const name = window.prompt('New variable name:');
    if (name && name.trim()) {
      workspace.createVariable(name.trim());
      if (activeCategory === 'VARIABLES') {
        openCategoryFlyout('VARIABLES');
      }
    }
  });

  // 3. Custom Sidebar Category Flyout Controller
  let activeCategory = null;
  const catItems = document.querySelectorAll('.cat-item');
  const exampleItems = document.querySelectorAll('.example-item');

  function buildVariablesFlyoutXml() {
    const vars = workspace.getAllVariables();
    const primaryVar = vars.length > 0 ? vars[0].name : 'x';
    let xml = `<xml>
      <button text="Create variable..." callbackKey="CREATE_PLANTOID_VAR"></button>
      <sep gap="20"></sep>
      <block type="plantoid_var_set">
        <field name="VAR">${primaryVar}</field>
        <value name="VALUE"><shadow type="plantoid_number"><field name="NUM">0</field></shadow></value>
      </block>
      <sep gap="20"></sep>
      <block type="plantoid_var_change">
        <field name="VAR">${primaryVar}</field>
        <value name="DELTA"><shadow type="plantoid_number"><field name="NUM">1</field></shadow></value>
      </block>`;
    for (const v of vars) {
      xml += `
      <sep gap="16"></sep>
      <block type="plantoid_var_get">
        <field name="VAR">${v.name}</field>
      </block>`;
    }
    xml += `</xml>`;
    return xml;
  }

  function openCategoryFlyout(catName) {
    if (!flyout) return;
    const xmlStr =
      catName === 'VARIABLES'
        ? buildVariablesFlyoutXml()
        : CATEGORY_FLYOUT_XML[catName];
    if (!xmlStr) return;

    const dom = Blockly.Xml.textToDom(xmlStr);
    flyout.show(Array.from(dom.children));
    activeCategory = catName;
    catItems.forEach((el) => {
      el.classList.toggle('active', el.dataset.category === catName);
    });
  }

  function closeCategoryFlyout() {
    if (flyout) {
      flyout.hide();
      // Reset horizontal scroll so blocks remain nicely visible on the left side of the workspace
      workspace.scroll(32, workspace.scrollY);
    }
    activeCategory = null;
    catItems.forEach((el) => el.classList.remove('active'));
  }

  catItems.forEach((item) => {
    item.addEventListener('click', () => {
      const cat = item.dataset.category;
      if (activeCategory === cat) {
        closeCategoryFlyout();
      } else {
        openCategoryFlyout(cat);
      }
    });
  });

  // Close flyout when user clicks empty workspace background or finishes dragging
  workspace.addChangeListener((event) => {
    if (
      event.type === Blockly.Events.BLOCK_CREATE ||
      (event.type === Blockly.Events.CLICK && event.targetType === 'workspace')
    ) {
      if (activeCategory) {
        closeCategoryFlyout();
      }
    }
  });

  // 4. Source Code Display with Line Numbers (matching Exhibit UI)
  const sourceCodeContainer = document.getElementById('sourceCodeContainer');
  const fxBtn = document.getElementById('fxBtn');
  const infoBtn = document.getElementById('infoBtn');
  const codeInfoModal = document.getElementById('codeInfoModal');
  let hideHelperFunctions = false;
  let currentGeneratedCode = '';

  fxBtn.addEventListener('click', () => {
    hideHelperFunctions = !hideHelperFunctions;
    fxBtn.classList.toggle('active', hideHelperFunctions);
    renderSourceCode();
  });

  infoBtn.addEventListener('click', () => {
    const visible = codeInfoModal.style.display !== 'none';
    codeInfoModal.style.display = visible ? 'none' : 'block';
    infoBtn.classList.toggle('active', !visible);
  });

  function renderSourceCode() {
    currentGeneratedCode = generatePlantoidCode(workspace);
    let displayCode = currentGeneratedCode;

    if (hideHelperFunctions) {
      // Collapse function colourRandom() and function randomNumber() if f(x) toggle is active
      displayCode = displayCode
        .replace(/function colourRandom\(\) \{[\s\S]*?\}\n\n/g, '')
        .replace(/function randomNumber\(a, b\) \{[\s\S]*?\}\n\n/g, '');
    }

    const lines = displayCode.split('\n');
    const minLines = Math.max(43, lines.length + 5);
    let html = '';
    for (let i = 1; i <= minLines; i++) {
      const text = i <= lines.length ? escapeHtml(lines[i - 1]) : '';
      html +=
        `<div class="code-line">` +
        `<span class="code-line-num">${i}:</span>` +
        `<span class="code-line-text">${text}</span>` +
        `</div>`;
    }
    sourceCodeContainer.innerHTML = html;
  }

  function escapeHtml(str) {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  // 5. Async Program Execution Engine (Play / Stop / Live Mode)
  const playStopBtn = document.getElementById('playStopBtn');
  const playIcon = document.getElementById('playIcon');
  const stopIcon = document.getElementById('stopIcon');
  const clearBtn = document.getElementById('clearBtn');
  const toggleSourceCode = document.getElementById('toggleSourceCode');
  const toggleLiveMode = document.getElementById('toggleLiveMode');
  const sourceCodePane = document.getElementById('sourceCodePane');
  const statusBadge = document.getElementById('statusBadge');

  let isPlaying = false;
  let currentRunId = 0;

  function updatePlayStopUI(playing) {
    isPlaying = playing;
    playStopBtn.classList.toggle('playing', playing);
    playIcon.style.display = playing ? 'none' : 'block';
    stopIcon.style.display = playing ? 'block' : 'none';
    statusBadge.textContent = playing ? 'Running...' : 'Ready';
    statusBadge.style.color = playing ? '#51cf66' : '#9aa2af';
  }

  function hslToHex(h, s, l) {
    let hue = Number(h) || 0;
    hue = ((hue % 360) + 360) % 360;
    const sat = Math.max(0, Math.min(100, Number(s) ?? 100)) / 100;
    const light = Math.max(0, Math.min(100, Number(l) ?? 50)) / 100;

    const c = (1 - Math.abs(2 * light - 1)) * sat;
    const x = c * (1 - Math.abs(((hue / 60) % 2) - 1));
    const m = light - c / 2;
    let rPrime = 0, gPrime = 0, bPrime = 0;

    if (hue < 60) {
      rPrime = c; gPrime = x; bPrime = 0;
    } else if (hue < 120) {
      rPrime = x; gPrime = c; bPrime = 0;
    } else if (hue < 180) {
      rPrime = 0; gPrime = c; bPrime = x;
    } else if (hue < 240) {
      rPrime = 0; gPrime = x; bPrime = c;
    } else if (hue < 300) {
      rPrime = x; gPrime = 0; bPrime = c;
    } else {
      rPrime = c; gPrime = 0; bPrime = x;
    }

    const r = Math.round((rPrime + m) * 255);
    const g = Math.round((gPrime + m) * 255);
    const b = Math.round((bPrime + m) * 255);
    return (
      '#' +
      ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)
    );
  }

  function stopProgram() {
    currentRunId++;
    updatePlayStopUI(false);
  }

  async function startProgram() {
    const runId = ++currentRunId;
    const code = generatePlantoidCode(workspace).trim();
    if (!code) {
      updatePlayStopUI(false);
      return;
    }

    updatePlayStopUI(true);

    // Inject a cooperative cancellation & anti-freeze check at the start of every loop body
    // while keeping the user-visible source code untouched.
    const safeExecCode = code.replace(
      /(while\s*\([^)]*\)\s*\{|for\s*\([^)]*\)\s*\{)/g,
      '$1 await __loopTick();'
    );

    let tickCounter = 0;
    const __loopTick = async () => {
      if (runId !== currentRunId) {
        throw new Error('__PLANTOID_ABORT__');
      }
      tickCounter++;
      // Yield to browser UI every 700 loop iterations even if user omitted display()/delay()
      if (tickCounter % 700 === 0) {
        await new Promise((r) => setTimeout(r, 0));
        if (runId !== currentRunId) {
          throw new Error('__PLANTOID_ABORT__');
        }
      }
    };

    const startIndex = (laneNr) => tree.startIndex(laneNr);
    const setHex = (segment, color) => tree.setHex(segment, color);
    const setSegmentHex = (branch, y, color) => tree.setSegmentHex(branch, y, color);
    const setAllHex = (color) => tree.setAllHex(color);

    const display = async () => {
      if (runId !== currentRunId) throw new Error('__PLANTOID_ABORT__');
      tree.commitDisplay();
      if (tree.lastWriteWasVisible) {
        // Yield 1 animation frame (~16ms) so animations like Example 4 run smoothly
        await new Promise((resolve) => requestAnimationFrame(resolve));
      }
      if (runId !== currentRunId) throw new Error('__PLANTOID_ABORT__');
    };

    const delay = async (ms) => {
      if (runId !== currentRunId) throw new Error('__PLANTOID_ABORT__');
      if (!tree.lastWriteWasVisible) return;
      const totalMs = Math.max(0, Number(ms) || 0);
      const start = performance.now();
      while (performance.now() - start < totalMs) {
        if (runId !== currentRunId) throw new Error('__PLANTOID_ABORT__');
        const remaining = totalMs - (performance.now() - start);
        await new Promise((r) => setTimeout(r, Math.min(30, remaining)));
      }
      if (runId !== currentRunId) throw new Error('__PLANTOID_ABORT__');
    };

    const AsyncFunction = Object.getPrototypeOf(async function () {}).constructor;
    let runnerFn;
    try {
      runnerFn = new AsyncFunction(
        'startIndex',
        'setHex',
        'setSegmentHex',
        'setAllHex',
        'hslToHex',
        'display',
        'delay',
        '__loopTick',
        safeExecCode
      );
    } catch (syntaxErr) {
      console.error('Generated code syntax error:', syntaxErr);
      statusBadge.textContent = 'Syntax Error';
      statusBadge.style.color = '#ff6b6b';
      updatePlayStopUI(false);
      return;
    }

    try {
      // As seen in the Technorama exhibit videos (Examples 1-3), programs repeat while Play is active
      while (runId === currentRunId) {
        const beforeTick = tickCounter;
        await runnerFn(
          startIndex,
          setHex,
          setSegmentHex,
          setAllHex,
          hslToHex,
          display,
          delay,
          __loopTick
        );
        // Ensure at least a brief yield between top-level program repetitions
        await new Promise((r) => setTimeout(r, 25));
        if (tickCounter === beforeTick && !code.includes('delay') && !code.includes('display')) {
          break;
        }
      }
    } catch (err) {
      if (err && err.message !== '__PLANTOID_ABORT__') {
        console.error('Runtime error:', err);
      }
    } finally {
      if (runId === currentRunId) {
        updatePlayStopUI(false);
      }
    }
  }

  playStopBtn.addEventListener('click', () => {
    if (isPlaying) {
      stopProgram();
    } else {
      startProgram();
    }
  });

  // Orange Broom Clear / Delete Button
  clearBtn.addEventListener('click', () => {
    stopProgram();
    closeCategoryFlyout();
    workspace.clear();
    ensureDefaultVariables();
    tree.clearAll();
    clearActiveExampleSelection();
    renderSourceCode();
  });

  // Show source code toggle
  toggleSourceCode.addEventListener('change', () => {
    sourceCodePane.classList.toggle('hidden', !toggleSourceCode.checked);
    Blockly.svgResize(workspace);
  });

  // Live mode toggle
  toggleLiveMode.addEventListener('change', () => {
    if (toggleLiveMode.checked && !isPlaying) {
      startProgram();
    }
  });

  // 6. Preset & Custom Local Examples ("MY EXAMPLES")
  const USER_EXAMPLES_STORAGE_KEY = 'plantoid_user_examples_v1';
  const userExampleListEl = document.getElementById('userExampleList');
  const userExamplesEmptyEl = document.getElementById('userExamplesEmpty');
  const saveExampleBtn = document.getElementById('saveExampleBtn');
  let activeUserExampleId = null;

  function clearActiveExampleSelection() {
    exampleItems.forEach((el) => el.classList.remove('active'));
    activeUserExampleId = null;
    if (userExampleListEl) {
      userExampleListEl.querySelectorAll('.user-example-item').forEach((el) => {
        el.classList.remove('active');
      });
    }
  }

  function loadUserExamples() {
    try {
      const raw = localStorage.getItem(USER_EXAMPLES_STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      return parsed.filter(
        (item) =>
          item &&
          typeof item.id === 'string' &&
          typeof item.name === 'string' &&
          typeof item.xml === 'string'
      );
    } catch {
      return [];
    }
  }

  function persistUserExamples(list) {
    try {
      localStorage.setItem(USER_EXAMPLES_STORAGE_KEY, JSON.stringify(list));
      return true;
    } catch {
      return false;
    }
  }

  function loadWorkspaceXml(xmlStr, autoPlay = true) {
    const dom = Blockly.Xml.textToDom(xmlStr);
    stopProgram();
    closeCategoryFlyout();
    Blockly.Events.disable();
    try {
      workspace.clear();
      ensureDefaultVariables();
      Blockly.Xml.domToWorkspace(dom, workspace);
    } finally {
      Blockly.Events.enable();
    }

    tree.clearAll();
    renderSourceCode();

    if (autoPlay || toggleLiveMode.checked) {
      startProgram();
    }
  }

  function loadExample(exampleNumber, autoPlay = true) {
    const xmlStr = EXAMPLE_PRESETS_XML[exampleNumber];
    if (!xmlStr) return;

    clearActiveExampleSelection();
    exampleItems.forEach((el) => {
      el.classList.toggle('active', Number(el.dataset.example) === Number(exampleNumber));
    });
    loadWorkspaceXml(xmlStr, autoPlay);
  }

  function loadUserExampleById(id, autoPlay = true) {
    const list = loadUserExamples();
    const item = list.find((ex) => ex.id === id);
    if (!item) return;

    clearActiveExampleSelection();
    activeUserExampleId = item.id;
    renderUserExamples();
    loadWorkspaceXml(item.xml, autoPlay);
  }

  function renderUserExamples() {
    const list = loadUserExamples();
    userExampleListEl.innerHTML = '';
    userExamplesEmptyEl.style.display = list.length === 0 ? 'block' : 'none';

    for (const item of list) {
      const li = document.createElement('li');
      li.className = 'user-example-item';
      if (item.id === activeUserExampleId) {
        li.classList.add('active');
      }
      li.title = item.name;
      li.tabIndex = 0;

      const bar = document.createElement('span');
      bar.className = 'ex-bar';

      const nameSpan = document.createElement('span');
      nameSpan.className = 'user-example-name';
      nameSpan.textContent = item.name;

      const actions = document.createElement('span');
      actions.className = 'user-example-actions';

      const renameBtn = document.createElement('button');
      renameBtn.type = 'button';
      renameBtn.className = 'user-ex-action-btn rename';
      renameBtn.title = `Rename "${item.name}"`;
      renameBtn.setAttribute('aria-label', `Rename ${item.name}`);
      renameBtn.innerHTML = '&#9998;';
      renameBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        openRenameExampleDialog(item.id);
      });

      const deleteBtn = document.createElement('button');
      deleteBtn.type = 'button';
      deleteBtn.className = 'user-ex-action-btn delete';
      deleteBtn.title = `Delete "${item.name}"`;
      deleteBtn.setAttribute('aria-label', `Delete ${item.name}`);
      deleteBtn.innerHTML = '&times;';
      deleteBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        openDeleteExampleDialog(item.id);
      });

      actions.appendChild(renameBtn);
      actions.appendChild(deleteBtn);

      li.appendChild(bar);
      li.appendChild(nameSpan);
      li.appendChild(actions);

      li.addEventListener('click', () => loadUserExampleById(item.id, true));
      li.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          loadUserExampleById(item.id, true);
        }
      });

      userExampleListEl.appendChild(li);
    }
  }

  exampleItems.forEach((item) => {
    item.addEventListener('click', () => {
      const exNum = Number(item.dataset.example);
      loadExample(exNum, true);
    });
  });

  // 7. Native Dialog Controllers (Save, Rename, Delete, Credits, AI Helper)
  // Safari fallback for <dialog closedby="any">
  if (!('closedBy' in HTMLDialogElement.prototype)) {
    const outsideDialog = (e, dlg) => {
      const r = dlg.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    document.querySelectorAll('dialog[closedby="any"]').forEach((dlg) => {
      let pressedOutside = false;
      dlg.addEventListener('pointerdown', (e) => {
        pressedOutside = outsideDialog(e, dlg);
      });
      dlg.addEventListener('pointerup', (e) => {
        if (pressedOutside && outsideDialog(e, dlg)) {
          dlg.close();
        }
      });
    });
  }

  // Save Example Dialog
  const saveExampleDialog = document.getElementById('saveExampleDialog');
  const saveExampleNameInput = document.getElementById('saveExampleName');
  const saveExampleHint = document.getElementById('saveExampleHint');
  const saveDialogSubmit = document.getElementById('saveDialogSubmit');

  function updateSaveOverwriteHint() {
    const blocksCount = workspace.getAllBlocks(false).length;
    if (blocksCount === 0) {
      saveExampleHint.textContent = 'Workspace is empty — add blocks before saving.';
      saveExampleHint.classList.add('error');
      saveDialogSubmit.disabled = true;
      saveDialogSubmit.textContent = 'Save';
      return;
    }

    saveExampleHint.classList.remove('error');
    saveDialogSubmit.disabled = false;
    const candidate = saveExampleNameInput.value.trim().toLowerCase();
    const existing = loadUserExamples().find((ex) => ex.name.toLowerCase() === candidate);
    if (candidate && existing) {
      saveExampleHint.textContent = `An example named "${existing.name}" exists and will be overwritten.`;
      saveDialogSubmit.textContent = 'Overwrite';
    } else {
      saveExampleHint.textContent = '';
      saveDialogSubmit.textContent = 'Save';
    }
  }

  function openSaveExampleDialog(prefillName = '') {
    let defaultName = prefillName.trim();
    if (!defaultName && activeUserExampleId) {
      const current = loadUserExamples().find((ex) => ex.id === activeUserExampleId);
      if (current) defaultName = current.name;
    }
    saveExampleNameInput.value = defaultName.slice(0, 48);
    updateSaveOverwriteHint();
    saveExampleDialog.showModal();
    saveExampleNameInput.select();
  }

  saveExampleBtn.addEventListener('click', () => openSaveExampleDialog(''));
  saveExampleNameInput.addEventListener('input', updateSaveOverwriteHint);

  saveExampleDialog.addEventListener('close', () => {
    const action = saveExampleDialog.returnValue;
    saveExampleDialog.returnValue = '';
    if (action !== 'save') return;

    const name = saveExampleNameInput.value.trim().slice(0, 48);
    if (!name || workspace.getAllBlocks(false).length === 0) return;

    const xmlStr = Blockly.Xml.domToText(Blockly.Xml.workspaceToDom(workspace));
    const list = loadUserExamples();
    const existingIdx = list.findIndex((ex) => ex.name.toLowerCase() === name.toLowerCase());
    let targetId;
    if (existingIdx !== -1) {
      list[existingIdx].name = name;
      list[existingIdx].xml = xmlStr;
      list[existingIdx].updatedAt = Date.now();
      targetId = list[existingIdx].id;
    } else {
      targetId = `ux_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
      list.push({
        id: targetId,
        name,
        xml: xmlStr,
        updatedAt: Date.now()
      });
    }

    if (persistUserExamples(list)) {
      clearActiveExampleSelection();
      activeUserExampleId = targetId;
      renderUserExamples();
    }
  });

  // Rename Example Dialog
  const renameExampleDialog = document.getElementById('renameExampleDialog');
  const renameExampleForm = document.getElementById('renameExampleForm');
  const renameExampleNameInput = document.getElementById('renameExampleName');
  const renameExampleHint = document.getElementById('renameExampleHint');
  let pendingRenameId = null;

  function openRenameExampleDialog(id) {
    const item = loadUserExamples().find((ex) => ex.id === id);
    if (!item) return;
    pendingRenameId = id;
    renameExampleNameInput.value = item.name;
    renameExampleHint.textContent = '';
    renameExampleHint.classList.remove('error');
    renameExampleDialog.showModal();
    renameExampleNameInput.select();
  }

  renameExampleForm.addEventListener('submit', (e) => {
    const submitterVal = e.submitter ? e.submitter.value : 'rename';
    if (submitterVal === 'cancel') return;

    const nextName = renameExampleNameInput.value.trim().slice(0, 48);
    if (!nextName) {
      e.preventDefault();
      renameExampleHint.textContent = 'Please enter a name.';
      renameExampleHint.classList.add('error');
      return;
    }

    const collision = loadUserExamples().find(
      (ex) => ex.id !== pendingRenameId && ex.name.toLowerCase() === nextName.toLowerCase()
    );
    if (collision) {
      e.preventDefault();
      renameExampleHint.textContent = `Another example is already named "${collision.name}".`;
      renameExampleHint.classList.add('error');
    }
  });

  renameExampleDialog.addEventListener('close', () => {
    const action = renameExampleDialog.returnValue;
    renameExampleDialog.returnValue = '';
    const targetId = pendingRenameId;
    pendingRenameId = null;
    if (action !== 'rename' || !targetId) return;

    const nextName = renameExampleNameInput.value.trim().slice(0, 48);
    if (!nextName) return;
    const list = loadUserExamples();
    const item = list.find((ex) => ex.id === targetId);
    if (!item) return;
    item.name = nextName;
    item.updatedAt = Date.now();
    persistUserExamples(list);
    renderUserExamples();
  });

  // Delete Example Confirmation Dialog
  const deleteExampleDialog = document.getElementById('deleteExampleDialog');
  const deleteExampleMessage = document.getElementById('deleteExampleMessage');
  let pendingDeleteId = null;

  function openDeleteExampleDialog(id) {
    const item = loadUserExamples().find((ex) => ex.id === id);
    if (!item) return;
    pendingDeleteId = id;
    deleteExampleMessage.textContent = `Remove "${item.name}" from your browser's saved examples?`;
    deleteExampleDialog.showModal();
  }

  deleteExampleDialog.addEventListener('close', () => {
    const action = deleteExampleDialog.returnValue;
    deleteExampleDialog.returnValue = '';
    const targetId = pendingDeleteId;
    pendingDeleteId = null;
    if (action !== 'delete' || !targetId) return;

    const list = loadUserExamples().filter((ex) => ex.id !== targetId);
    persistUserExamples(list);
    if (activeUserExampleId === targetId) {
      activeUserExampleId = null;
    }
    renderUserExamples();
  });

  // Credits & Legal Notice Dialog
  const creditsBtn = document.getElementById('creditsBtn');
  const creditsDialog = document.getElementById('creditsDialog');
  const creditsCloseTopBtn = document.getElementById('creditsCloseTopBtn');
  const creditsCloseBtn = document.getElementById('creditsCloseBtn');

  creditsBtn.addEventListener('click', () => creditsDialog.showModal());
  creditsCloseTopBtn.addEventListener('click', () => creditsDialog.close('close'));
  creditsCloseBtn.addEventListener('click', () => creditsDialog.close('close'));
  creditsDialog.addEventListener('close', () => {
    creditsDialog.returnValue = '';
  });

  // AI Helper Dialog (Copy/Paste Any AI + OpenRouter Free OAuth PKCE)
  const aiHelperBtn = document.getElementById('aiHelperBtn');
  const aiHelperDialog = document.getElementById('aiHelperDialog');
  const aiDialogCloseBtn = document.getElementById('aiDialogCloseBtn');
  const aiDialogDoneBtn = document.getElementById('aiDialogDoneBtn');
  const aiPromptInput = document.getElementById('aiPromptInput');
  const aiModifyCurrent = document.getElementById('aiModifyCurrent');
  const aiTabCopyPaste = document.getElementById('aiTabCopyPaste');
  const aiTabOpenRouter = document.getElementById('aiTabOpenRouter');
  const aiPanelCopyPaste = document.getElementById('aiPanelCopyPaste');
  const aiPanelOpenRouter = document.getElementById('aiPanelOpenRouter');
  const aiCopyPromptBtn = document.getElementById('aiCopyPromptBtn');
  const aiCopyConfirm = document.getElementById('aiCopyConfirm');
  const aiPasteInput = document.getElementById('aiPasteInput');
  const aiLoadPastedBtn = document.getElementById('aiLoadPastedBtn');
  const aiOrDisconnected = document.getElementById('aiOrDisconnected');
  const aiOrConnected = document.getElementById('aiOrConnected');
  const aiConnectOrBtn = document.getElementById('aiConnectOrBtn');
  const aiDisconnectOrBtn = document.getElementById('aiDisconnectOrBtn');
  const aiGenerateOrBtn = document.getElementById('aiGenerateOrBtn');
  const aiOrGenStatus = document.getElementById('aiOrGenStatus');
  const aiErrorBox = document.getElementById('aiErrorBox');
  const aiErrorText = document.getElementById('aiErrorText');
  const aiCopyFixBtn = document.getElementById('aiCopyFixBtn');
  const aiSuccessBox = document.getElementById('aiSuccessBox');
  const aiSuccessText = document.getElementById('aiSuccessText');
  const aiQuickSaveBtn = document.getElementById('aiQuickSaveBtn');

  let lastAiRawOutput = '';
  let lastAiError = '';
  let lastAiSuggestedName = '';

  function clearAiFeedback() {
    aiErrorBox.hidden = true;
    aiErrorText.textContent = '';
    aiCopyFixBtn.hidden = true;
    aiSuccessBox.hidden = true;
    aiSuccessText.textContent = '';
  }

  function showAiError(msg, showFixButton = false) {
    aiSuccessBox.hidden = true;
    aiErrorText.textContent = msg;
    aiErrorBox.hidden = false;
    aiCopyFixBtn.hidden = !showFixButton;
  }

  function showAiSuccess(suggestedName) {
    aiErrorBox.hidden = true;
    aiCopyFixBtn.hidden = true;
    lastAiSuggestedName = suggestedName || 'AI Light Show';
    aiSuccessText.textContent = `Loaded "${lastAiSuggestedName}" into Blockly and started playback!`;
    aiSuccessBox.hidden = false;
  }

  function switchAiTab(mode) {
    const isCopyPaste = mode === 'copy';
    aiTabCopyPaste.classList.toggle('active', isCopyPaste);
    aiTabCopyPaste.setAttribute('aria-selected', String(isCopyPaste));
    aiPanelCopyPaste.hidden = !isCopyPaste;

    aiTabOpenRouter.classList.toggle('active', !isCopyPaste);
    aiTabOpenRouter.setAttribute('aria-selected', String(!isCopyPaste));
    aiPanelOpenRouter.hidden = isCopyPaste;
  }

  function syncOpenRouterUI() {
    const connected = window.PlantoidAI && window.PlantoidAI.isOpenRouterConnected();
    aiOrDisconnected.hidden = connected;
    aiOrConnected.hidden = !connected;
  }

  async function copyTextToClipboard(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      return;
    }
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
  }

  function buildPromptFromModal() {
    const currentCode = aiModifyCurrent.checked ? generatePlantoidCode(workspace) : null;
    return window.PlantoidAI.buildAiPrompt(aiPromptInput.value, currentCode);
  }

  function applyAiReply(rawReply) {
    lastAiRawOutput = String(rawReply || '');
    try {
      const compiled = window.PlantoidAI.compileAiOutputToXml(rawReply);
      clearActiveExampleSelection();
      loadWorkspaceXml(compiled.xml, true);
      showAiSuccess(compiled.name || 'AI Light Show');
    } catch (err) {
      lastAiError = err.message || 'Could not compile AI output.';
      showAiError(lastAiError, Boolean(lastAiRawOutput.trim()));
    }
  }

  aiHelperBtn.addEventListener('click', () => {
    clearAiFeedback();
    aiCopyConfirm.textContent = '';
    aiOrGenStatus.textContent = '';
    syncOpenRouterUI();
    aiHelperDialog.showModal();
  });

  aiDialogCloseBtn.addEventListener('click', () => aiHelperDialog.close('close'));
  aiDialogDoneBtn.addEventListener('click', () => aiHelperDialog.close('close'));
  aiHelperDialog.addEventListener('close', () => {
    aiHelperDialog.returnValue = '';
  });

  aiTabCopyPaste.addEventListener('click', () => switchAiTab('copy'));
  aiTabOpenRouter.addEventListener('click', () => switchAiTab('openrouter'));

  aiCopyPromptBtn.addEventListener('click', async () => {
    clearAiFeedback();
    try {
      await copyTextToClipboard(buildPromptFromModal());
      aiCopyConfirm.textContent = 'Prompt copied! Paste it into your AI.';
      setTimeout(() => {
        aiCopyConfirm.textContent = '';
      }, 3500);
    } catch (err) {
      showAiError(`Could not copy to clipboard: ${err.message}`, false);
    }
  });

  aiLoadPastedBtn.addEventListener('click', () => {
    clearAiFeedback();
    applyAiReply(aiPasteInput.value);
  });

  aiConnectOrBtn.addEventListener('click', async () => {
    clearAiFeedback();
    try {
      await window.PlantoidAI.startOpenRouterAuth();
    } catch (err) {
      showAiError(err.message, false);
    }
  });

  aiDisconnectOrBtn.addEventListener('click', () => {
    window.PlantoidAI.disconnectOpenRouter();
    syncOpenRouterUI();
    clearAiFeedback();
    aiOrGenStatus.textContent = '';
  });

  aiGenerateOrBtn.addEventListener('click', async () => {
    clearAiFeedback();
    aiGenerateOrBtn.disabled = true;
    aiOrGenStatus.textContent = 'Generating with openrouter/free...';
    try {
      const prompt = buildPromptFromModal();
      const reply = await window.PlantoidAI.generateWithOpenRouter(prompt);
      aiOrGenStatus.textContent = '';
      applyAiReply(reply);
    } catch (err) {
      aiOrGenStatus.textContent = '';
      syncOpenRouterUI();
      showAiError(err.message, false);
    } finally {
      aiGenerateOrBtn.disabled = false;
    }
  });

  aiCopyFixBtn.addEventListener('click', async () => {
    try {
      const fixPrompt = window.PlantoidAI.buildFixPrompt(lastAiRawOutput, lastAiError);
      await copyTextToClipboard(fixPrompt);
      aiCopyConfirm.textContent = 'Fix-it prompt copied!';
      setTimeout(() => {
        aiCopyConfirm.textContent = '';
      }, 3500);
    } catch (err) {
      showAiError(`Could not copy fix-it prompt: ${err.message}`, false);
    }
  });

  aiQuickSaveBtn.addEventListener('click', () => {
    const suggested = lastAiSuggestedName;
    aiHelperDialog.close('save');
    openSaveExampleDialog(suggested);
  });

  // Workspace change listener for real-time source code generation and Live mode
  let liveRestartTimer = null;
  workspace.addChangeListener((event) => {
    if (event.isUiEvent) return;
    renderSourceCode();
    if (toggleLiveMode.checked) {
      clearTimeout(liveRestartTimer);
      liveRestartTimer = setTimeout(() => {
        startProgram();
      }, 250);
    }
  });

  window.addEventListener('resize', () => {
    Blockly.svgResize(workspace);
    tree.render();
  });

  // Render saved user examples and load Example 1 on initial startup
  renderUserExamples();
  loadExample(1, true);

  // Handle OpenRouter OAuth PKCE redirect callback if present
  if (window.PlantoidAI) {
    window.PlantoidAI.handleOpenRouterCallback().then((res) => {
      syncOpenRouterUI();
      if (res.justConnected) {
        switchAiTab('openrouter');
        aiHelperDialog.showModal();
        aiOrGenStatus.textContent = 'Connected! Describe an animation above and click Generate & Run.';
      } else if (res.error) {
        switchAiTab('openrouter');
        aiHelperDialog.showModal();
        showAiError(res.error, false);
      }
    });
  }
})();
