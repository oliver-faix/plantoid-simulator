/**
 * Technorama "Plantoid" Blockly Blocks, Toolbox Flyouts, Presets & Code Generator
 *
 * Replicates the exact blocks, colors, Zelos rounded look, and JavaScript code
 * output captured from the Technorama Plantoid exhibit.
 */

const CATEGORY_COLORS = {
  LIGHT: '#d92414',
  COLOR: '#eb8c1f',
  CONTROL: '#ebc31f',
  LOGIC: '#8ed629',
  MATH: '#52d99b',
  VARIABLES: '#218ef5'
};

function registerPlantoidBlocks() {
  // ----------------- LIGHT CATEGORY -----------------

  // 1. color the Plantoid [COLOR]
  Blockly.Blocks['plantoid_color_all'] = {
    init: function () {
      this.appendValueInput('COLOR')
        .setCheck('Colour')
        .appendField('color the Plantoid');
      this.setInputsInline(true);
      this.setPreviousStatement(true, null);
      this.setNextStatement(true, null);
      this.setColour(CATEGORY_COLORS.LIGHT);
    }
  };

  // 2. display
  Blockly.Blocks['plantoid_display'] = {
    init: function () {
      this.appendDummyInput().appendField('display');
      this.setPreviousStatement(true, null);
      this.setNextStatement(true, null);
      this.setColour(CATEGORY_COLORS.LIGHT);
    }
  };

  // 3. set branch [BRANCH] to color [COLOR]
  Blockly.Blocks['plantoid_set_branch'] = {
    init: function () {
      this.appendValueInput('BRANCH')
        .setCheck('Number')
        .appendField('set branch');
      this.appendValueInput('COLOR')
        .setCheck('Colour')
        .appendField('to color');
      this.setInputsInline(false);
      this.setPreviousStatement(true, null);
      this.setNextStatement(true, null);
      this.setColour(CATEGORY_COLORS.LIGHT);
    }
  };

  // 4. set branches from [FROM] to [TO] to color [COLOR]
  Blockly.Blocks['plantoid_set_branches_range'] = {
    init: function () {
      this.appendValueInput('FROM')
        .setCheck('Number')
        .appendField('set branches from');
      this.appendValueInput('TO')
        .setCheck('Number')
        .appendField('to');
      this.appendValueInput('COLOR')
        .setCheck('Colour')
        .appendField('to color');
      this.setInputsInline(false);
      this.setPreviousStatement(true, null);
      this.setNextStatement(true, null);
      this.setColour(CATEGORY_COLORS.LIGHT);
    }
  };

  // 5. set pixels [P_FROM] to [P_TO] of branches [B_FROM] to [B_TO] to color [COLOR]
  Blockly.Blocks['plantoid_set_pixels_branches'] = {
    init: function () {
      this.appendValueInput('P_FROM')
        .setCheck('Number')
        .appendField('set pixels');
      this.appendValueInput('P_TO')
        .setCheck('Number')
        .appendField('to');
      this.appendDummyInput()
        .appendField('of branches');
      this.appendValueInput('B_FROM')
        .setCheck('Number');
      this.appendValueInput('B_TO')
        .setCheck('Number')
        .appendField('to');
      this.appendDummyInput()
        .appendField('to color');
      this.appendValueInput('COLOR')
        .setCheck('Colour');
      this.setInputsInline(true);
      this.setPreviousStatement(true, null);
      this.setNextStatement(true, null);
      this.setColour(CATEGORY_COLORS.LIGHT);
    }
  };

  // 6. set pixel [PIXEL] to color [COLOR]
  Blockly.Blocks['plantoid_set_pixel'] = {
    init: function () {
      this.appendValueInput('PIXEL')
        .setCheck('Number')
        .appendField('set pixel');
      this.appendValueInput('COLOR')
        .setCheck('Colour')
        .appendField('to color');
      this.setInputsInline(false);
      this.setPreviousStatement(true, null);
      this.setNextStatement(true, null);
      this.setColour(CATEGORY_COLORS.LIGHT);
    }
  };

  // 7. set pixel coordinates: x [X] y [Y] to color [COLOR]
  Blockly.Blocks['plantoid_set_pixel_xy'] = {
    init: function () {
      this.appendDummyInput().appendField('set pixel coordinates:');
      this.appendValueInput('X')
        .setCheck('Number')
        .appendField('x');
      this.appendValueInput('Y')
        .setCheck('Number')
        .appendField('y');
      this.appendValueInput('COLOR')
        .setCheck('Colour')
        .appendField('to color');
      this.setInputsInline(false);
      this.setPreviousStatement(true, null);
      this.setNextStatement(true, null);
      this.setColour(CATEGORY_COLORS.LIGHT);
    }
  };

  // ----------------- COLOR CATEGORY -----------------

  // Color swatch block
  Blockly.Blocks['plantoid_colour_picker'] = {
    init: function () {
      const field = new Blockly.FieldColour('#ff0000');
      this.appendDummyInput().appendField(field, 'COLOUR');
      this.setOutput(true, 'Colour');
      this.setColour(CATEGORY_COLORS.COLOR);
    }
  };

  // random colour
  Blockly.Blocks['plantoid_random_colour'] = {
    init: function () {
      this.appendDummyInput().appendField('random colour');
      this.setOutput(true, 'Colour');
      this.setColour(CATEGORY_COLORS.COLOR);
    }
  };

  // HSL color mix: hue [H] saturation [S] lightness [L]
  Blockly.Blocks['plantoid_hsl_color'] = {
    init: function () {
      this.appendDummyInput().appendField('HSL color mix');
      this.appendValueInput('HUE')
        .setCheck('Number')
        .setAlign(Blockly.ALIGN_RIGHT)
        .appendField('hue');
      this.appendValueInput('SAT')
        .setCheck('Number')
        .setAlign(Blockly.ALIGN_RIGHT)
        .appendField('saturation');
      this.appendValueInput('LIGHT')
        .setCheck('Number')
        .setAlign(Blockly.ALIGN_RIGHT)
        .appendField('lightness');
      this.setInputsInline(false);
      this.setOutput(true, 'Colour');
      this.setColour(CATEGORY_COLORS.COLOR);
      this.setTooltip('Hue (0-360°), Saturation (0-100%), Lightness (0-100%)');
    }
  };

  // ----------------- CONTROL CATEGORY -----------------

  // wait (s) [SECONDS]
  Blockly.Blocks['plantoid_wait'] = {
    init: function () {
      this.appendValueInput('SECONDS')
        .setCheck('Number')
        .appendField('wait (s)');
      this.setInputsInline(true);
      this.setPreviousStatement(true, null);
      this.setNextStatement(true, null);
      this.setColour(CATEGORY_COLORS.CONTROL);
    }
  };

  // forever
  Blockly.Blocks['plantoid_forever'] = {
    init: function () {
      this.appendDummyInput().appendField('forever');
      this.appendStatementInput('DO');
      this.setPreviousStatement(true, null);
      this.setNextStatement(true, null);
      this.setColour(CATEGORY_COLORS.CONTROL);
    }
  };

  // repeat [TIMES] times
  Blockly.Blocks['plantoid_repeat'] = {
    init: function () {
      this.appendValueInput('TIMES')
        .setCheck('Number')
        .appendField('repeat');
      this.appendDummyInput().appendField('times');
      this.appendStatementInput('DO');
      this.setInputsInline(true);
      this.setPreviousStatement(true, null);
      this.setNextStatement(true, null);
      this.setColour(CATEGORY_COLORS.CONTROL);
    }
  };

  // ----------------- LOGIC CATEGORY -----------------

  // while [COND] do
  Blockly.Blocks['plantoid_while'] = {
    init: function () {
      this.appendValueInput('COND')
        .setCheck('Boolean')
        .appendField('while');
      this.appendStatementInput('DO')
        .appendField('do');
      this.setInputsInline(true);
      this.setPreviousStatement(true, null);
      this.setNextStatement(true, null);
      this.setColour(CATEGORY_COLORS.LOGIC);
    }
  };

  // if [COND] do ... else ...
  Blockly.Blocks['plantoid_if_else'] = {
    init: function () {
      this.appendValueInput('COND')
        .setCheck('Boolean')
        .appendField('if');
      this.appendStatementInput('DO')
        .appendField('do');
      this.appendStatementInput('ELSE')
        .appendField('else');
      this.setInputsInline(true);
      this.setPreviousStatement(true, null);
      this.setNextStatement(true, null);
      this.setColour(CATEGORY_COLORS.LOGIC);
    }
  };

  // [A] [OP] [B]
  Blockly.Blocks['plantoid_compare'] = {
    init: function () {
      this.appendValueInput('A').setCheck('Number');
      this.appendDummyInput().appendField(
        new Blockly.FieldDropdown([
          ['=', 'EQ'],
          ['≠', 'NEQ'],
          ['<', 'LT'],
          ['≤', 'LTE'],
          ['>', 'GT'],
          ['≥', 'GTE']
        ]),
        'OP'
      );
      this.appendValueInput('B').setCheck('Number');
      this.setInputsInline(true);
      this.setOutput(true, 'Boolean');
      this.setColour(CATEGORY_COLORS.LOGIC);
    }
  };

  // ----------------- MATH CATEGORY -----------------

  // Number literal
  Blockly.Blocks['plantoid_number'] = {
    init: function () {
      this.appendDummyInput().appendField(new Blockly.FieldNumber(0), 'NUM');
      this.setOutput(true, 'Number');
      this.setColour(CATEGORY_COLORS.MATH);
    }
  };

  // Arithmetic [A] [+ - x / ^] [B]
  Blockly.Blocks['plantoid_arithmetic'] = {
    init: function () {
      this.appendValueInput('A').setCheck('Number');
      this.appendDummyInput().appendField(
        new Blockly.FieldDropdown([
          ['+', 'ADD'],
          ['-', 'MINUS'],
          ['×', 'MULTIPLY'],
          ['÷', 'DIVIDE'],
          ['^', 'POWER']
        ]),
        'OP'
      );
      this.appendValueInput('B').setCheck('Number');
      this.setInputsInline(true);
      this.setOutput(true, 'Number');
      this.setColour(CATEGORY_COLORS.MATH);
    }
  };

  // random number between [FROM] and [TO]
  Blockly.Blocks['plantoid_random_int'] = {
    init: function () {
      this.appendValueInput('FROM')
        .setCheck('Number')
        .appendField('random number between');
      this.appendValueInput('TO')
        .setCheck('Number')
        .appendField('and');
      this.setInputsInline(true);
      this.setOutput(true, 'Number');
      this.setColour(CATEGORY_COLORS.MATH);
    }
  };

  // ----------------- VARIABLES CATEGORY -----------------

  // set [VAR] to [VALUE]
  Blockly.Blocks['plantoid_var_set'] = {
    init: function () {
      this.appendValueInput('VALUE')
        .setCheck('Number')
        .appendField('set')
        .appendField(new Blockly.FieldVariable('x'), 'VAR')
        .appendField('to');
      this.setInputsInline(true);
      this.setPreviousStatement(true, null);
      this.setNextStatement(true, null);
      this.setColour(CATEGORY_COLORS.VARIABLES);
    }
  };

  // change [VAR] by [DELTA]
  Blockly.Blocks['plantoid_var_change'] = {
    init: function () {
      this.appendValueInput('DELTA')
        .setCheck('Number')
        .appendField('change')
        .appendField(new Blockly.FieldVariable('x'), 'VAR')
        .appendField('by');
      this.setInputsInline(true);
      this.setPreviousStatement(true, null);
      this.setNextStatement(true, null);
      this.setColour(CATEGORY_COLORS.VARIABLES);
    }
  };

  // [VAR] getter
  Blockly.Blocks['plantoid_var_get'] = {
    init: function () {
      this.appendDummyInput().appendField(new Blockly.FieldVariable('x'), 'VAR');
      this.setOutput(true, 'Number');
      this.setColour(CATEGORY_COLORS.VARIABLES);
    }
  };
}

/**
 * Custom Code Generator that produces the exact JavaScript code shown on the
 * Technorama Plantoid exhibit screen.
 */
function generatePlantoidCode(workspace) {
  let usesColourRandom = false;
  let usesRandomNumber = false;
  const usedVars = new Set();
  let repeatDepth = 0;

  function varName(block, fieldName = 'VAR') {
    const variable = block.getField(fieldName)?.getVariable();
    const raw = variable ? variable.name : (block.getFieldValue(fieldName) || 'x');
    const clean = raw.replace(/[^a-zA-Z0-9_$]/g, '_') || 'x';
    usedVars.add(clean);
    return clean;
  }

  function containsHslBlock(block) {
    if (!block) return false;
    if (block.type === 'plantoid_hsl_color') return true;
    for (const input of block.inputList) {
      const target = input.connection && input.connection.targetBlock();
      if (target && containsHslBlock(target)) return true;
    }
    return false;
  }

  function valueToCode(block, inputName, defaultVal = '0', parentPrec = 0) {
    const target = block.getInputTargetBlock(inputName);
    if (!target) return defaultVal;
    return evalBlock(target, parentPrec);
  }

  function evalBlock(block, parentPrec = 0) {
    switch (block.type) {
      case 'plantoid_colour_picker':
      case 'colour_picker': {
        const c = block.getFieldValue('COLOUR') || '#ff0000';
        return `'${c.toLowerCase()}'`;
      }
      case 'plantoid_random_colour': {
        usesColourRandom = true;
        return 'colourRandom()';
      }
      case 'plantoid_hsl_color': {
        const h = valueToCode(block, 'HUE', '0', 0);
        const s = valueToCode(block, 'SAT', '100', 0);
        const l = valueToCode(block, 'LIGHT', '50', 0);
        return `hslToHex(${h}, ${s}, ${l})`;
      }
      case 'plantoid_number':
      case 'math_number': {
        const n = block.getFieldValue('NUM');
        return String(n ?? 0);
      }
      case 'plantoid_var_get':
      case 'variables_get': {
        return varName(block, 'VAR');
      }
      case 'plantoid_random_int': {
        usesRandomNumber = true;
        const a = valueToCode(block, 'FROM', '0', 0);
        const b = valueToCode(block, 'TO', '21', 0);
        return `randomNumber(${a},${b})`;
      }
      case 'plantoid_arithmetic': {
        const op = block.getFieldValue('OP');
        if (op === 'POWER') {
          const left = valueToCode(block, 'A', '0', 0);
          const right = valueToCode(block, 'B', '0', 0);
          return `Math.pow(${left}, ${right})`;
        }
        const opMap = {
          ADD: { sym: '+', prec: 1 },
          MINUS: { sym: '-', prec: 1 },
          MULTIPLY: { sym: '*', prec: 2.2 },
          DIVIDE: { sym: '/', prec: 2 }
        };
        const opInfo = opMap[op] || opMap.ADD;
        const left = valueToCode(block, 'A', '0', opInfo.prec);
        const right = valueToCode(block, 'B', '0', opInfo.prec + 0.1);
        const expr = `${left} ${opInfo.sym} ${right}`;
        if (parentPrec > opInfo.prec) {
          return `(${expr})`;
        }
        return expr;
      }
      case 'plantoid_compare': {
        const opMap = {
          EQ: '==',
          NEQ: '!=',
          LT: '<',
          LTE: '<=',
          GT: '>',
          GTE: '>='
        };
        const sym = opMap[block.getFieldValue('OP')] || '==';
        const left = valueToCode(block, 'A', '0', 0);
        const right = valueToCode(block, 'B', '0', 0);
        return `${left} ${sym} ${right}`;
      }
      default:
        return '0';
    }
  }

  function hslComments(indent) {
    return (
      `${indent}// Hue, from 0° to 360°\n` +
      `${indent}// Saturation, from 0% to 100%\n` +
      `${indent}// Lightness, from 0% to 100%\n`
    );
  }

  function statementChainToCode(startBlock, indent = '') {
    let code = '';
    let cur = startBlock;
    while (cur) {
      code += statementBlockToCode(cur, indent);
      cur = cur.getNextBlock();
    }
    return code;
  }

  function statementBlockToCode(block, indent = '') {
    const colorBlock = block.getInputTargetBlock && block.getInputTargetBlock('COLOR');
    const preComments = containsHslBlock(colorBlock) ? hslComments(indent) : '';

    switch (block.type) {
      case 'plantoid_color_all': {
        const color = valueToCode(block, 'COLOR', `'#000000'`);
        return `${preComments}${indent}setAllHex(${color});\n`;
      }
      case 'plantoid_display': {
        return `${indent}await display();\n`;
      }
      case 'plantoid_set_branch': {
        const color = valueToCode(block, 'COLOR', `'#ff0000'`);
        const branch = valueToCode(block, 'BRANCH', '0');
        return (
          `${preComments}` +
          `${indent}var color = ${color};\n` +
          `${indent}var laneNr = ${branch};\n` +
          `${indent}var start = startIndex(laneNr);\n` +
          `${indent}var stop = startIndex(laneNr+1);\n` +
          `${indent}for (let segment = start; segment < stop; segment++) {\n` +
          `${indent}   setHex(segment, color);\n` +
          `${indent}}\n`
        );
      }
      case 'plantoid_set_branches_range': {
        const color = valueToCode(block, 'COLOR', `'#ff0000'`);
        const fromB = valueToCode(block, 'FROM', '0');
        const toB = valueToCode(block, 'TO', '21');
        return (
          `${preComments}` +
          `${indent}var color = ${color};\n` +
          `${indent}var start = startIndex(${fromB});\n` +
          `${indent}var stop = startIndex(${toB}+1);\n` +
          `${indent}for (let segment = start; segment < stop; segment++) {\n` +
          `${indent}   setHex(segment, color);\n` +
          `${indent}}\n`
        );
      }
      case 'plantoid_set_pixels_branches': {
        const color = valueToCode(block, 'COLOR', `'#ff0000'`);
        const pFrom = valueToCode(block, 'P_FROM', '0');
        const pTo = valueToCode(block, 'P_TO', '0');
        const bFrom = valueToCode(block, 'B_FROM', '0');
        const bTo = valueToCode(block, 'B_TO', '21');
        return (
          `${preComments}` +
          `${indent}var color = ${color};\n` +
          `${indent}for (let i = ${bFrom}; i <= ${bTo}; i++) {\n` +
          `${indent}  for (let j = ${pFrom}; j <= ${pTo}; j++) {\n` +
          `${indent}    setSegmentHex(i, j, color);\n` +
          `${indent}  }\n` +
          `${indent}}\n`
        );
      }
      case 'plantoid_set_pixel': {
        const color = valueToCode(block, 'COLOR', `'#ff0000'`);
        const pixel = valueToCode(block, 'PIXEL', '0');
        return (
          `${preComments}` +
          `${indent}var color = ${color};\n` +
          `${indent}setHex(${pixel}, color);\n`
        );
      }
      case 'plantoid_set_pixel_xy': {
        const x = valueToCode(block, 'X', '0');
        const y = valueToCode(block, 'Y', '0');
        const color = valueToCode(block, 'COLOR', `'#ff0000'`);
        return `${preComments}${indent}setSegmentHex(${x}, ${y}, ${color});\n`;
      }
      case 'plantoid_wait': {
        const secs = valueToCode(block, 'SECONDS', '1');
        return `${indent}await delay((${secs})*1000);\n`;
      }
      case 'plantoid_forever': {
        const body = statementChainToCode(block.getInputTargetBlock('DO'), indent + '  ');
        return `${indent}while(true) {\n${body}\n${indent}}\n`;
      }
      case 'plantoid_repeat': {
        repeatDepth++;
        // Notice in Example 4: outer repeat uses count2, inner repeat uses count when nested!
        // We determine if there is an inner repeat inside DO:
        const doBlock = block.getInputTargetBlock('DO');
        const hasChildRepeat = checkHasRepeat(doBlock);
        const loopVar = hasChildRepeat ? 'count2' : (repeatDepth > 2 ? `count${repeatDepth}` : 'count');
        const times = valueToCode(block, 'TIMES', '3');
        const body = statementChainToCode(doBlock, indent + '  ');
        repeatDepth--;
        return `${indent}for (var ${loopVar} = 0; ${loopVar} < ${times}; ${loopVar}++) {\n${body}${indent}}\n`;
      }
      case 'plantoid_while': {
        const cond = valueToCode(block, 'COND', 'false');
        const body = statementChainToCode(block.getInputTargetBlock('DO'), indent + '  ');
        return `${indent}while(${cond}) {\n${body}\n${indent}}\n`;
      }
      case 'plantoid_if_else': {
        const cond = valueToCode(block, 'COND', 'true');
        const doBody = statementChainToCode(block.getInputTargetBlock('DO'), indent + '  ');
        const elseBlock = block.getInputTargetBlock('ELSE');
        if (elseBlock) {
          const elseBody = statementChainToCode(elseBlock, indent + '  ');
          return `${indent}if (${cond}) {\n${doBody}${indent}} else {\n${elseBody}${indent}}\n`;
        }
        return `${indent}if (${cond}) {\n${doBody}${indent}}\n`;
      }
      case 'plantoid_var_set':
      case 'variables_set': {
        const v = varName(block, 'VAR');
        const val = valueToCode(block, 'VALUE', '0');
        return `${indent}${v} = ${val};\n`;
      }
      case 'plantoid_var_change':
      case 'math_change': {
        const v = varName(block, 'VAR');
        const delta = valueToCode(block, 'DELTA', '1');
        return `${indent}${v} = (typeof ${v} === 'number' ? ${v} : 0) + ${delta};\n`;
      }
      default:
        return '';
    }
  }

  function checkHasRepeat(startBlock) {
    let cur = startBlock;
    while (cur) {
      if (cur.type === 'plantoid_repeat') return true;
      for (const input of cur.inputList) {
        const t = input.connection && input.connection.targetBlock();
        if (t && checkHasRepeat(t)) return true;
      }
      cur = cur.getNextBlock();
    }
    return false;
  }

  const topBlocks = workspace.getTopBlocks(true);
  let bodyCode = '';
  for (const b of topBlocks) {
    bodyCode += statementChainToCode(b, '');
  }

  let header = '';
  if (usedVars.size > 0) {
    header += `var ${Array.from(usedVars).join(', ')};\n\n`;
  }
  if (usesColourRandom) {
    header +=
      `function colourRandom() {\n` +
      `  var num = Math.floor(Math.random() * Math.pow(2, 24));\n` +
      `  return '#' + ('00000' + num.toString(16)).substr(-6);\n` +
      `}\n\n`;
  }
  if (usesRandomNumber) {
    header +=
      `function randomNumber(a, b) {\n` +
      `  if (a > b) {\n` +
      `    const c = a;\n` +
      `    a = b;\n` +
      `    b = c;\n` +
      `  }\n` +
      `  return Math.floor(Math.random() * (b - a + 1) + a);\n` +
      `}\n\n`;
  }

  if (header) {
    header += '\n';
  }

  return header + bodyCode;
}

/**
 * Category Flyout XML definitions matching the screenshots (light.jpg, control.jpg,
 * logic.jpg, math.jpg, variables.jpg).
 */
const CATEGORY_FLYOUT_XML = {
  LIGHT: `
    <xml>
      <block type="plantoid_color_all">
        <value name="COLOR">
          <shadow type="plantoid_colour_picker"><field name="COLOUR">#d92414</field></shadow>
        </value>
        <next><block type="plantoid_display"></block></next>
      </block>
      <sep gap="22"></sep>
      <block type="plantoid_set_branch">
        <value name="BRANCH">
          <shadow type="plantoid_number"><field name="NUM">0</field></shadow>
        </value>
        <value name="COLOR">
          <shadow type="plantoid_colour_picker"><field name="COLOUR">#d92414</field></shadow>
        </value>
        <next><block type="plantoid_display"></block></next>
      </block>
      <sep gap="22"></sep>
      <block type="plantoid_set_branches_range">
        <value name="FROM">
          <shadow type="plantoid_number"><field name="NUM">0</field></shadow>
        </value>
        <value name="TO">
          <shadow type="plantoid_number"><field name="NUM">21</field></shadow>
        </value>
        <value name="COLOR">
          <shadow type="plantoid_colour_picker"><field name="COLOUR">#d92414</field></shadow>
        </value>
        <next><block type="plantoid_display"></block></next>
      </block>
      <sep gap="22"></sep>
      <block type="plantoid_set_pixels_branches">
        <value name="P_FROM">
          <shadow type="plantoid_number"><field name="NUM">3</field></shadow>
        </value>
        <value name="P_TO">
          <shadow type="plantoid_number"><field name="NUM">6</field></shadow>
        </value>
        <value name="B_FROM">
          <shadow type="plantoid_number"><field name="NUM">5</field></shadow>
        </value>
        <value name="B_TO">
          <shadow type="plantoid_number"><field name="NUM">16</field></shadow>
        </value>
        <value name="COLOR">
          <shadow type="plantoid_colour_picker"><field name="COLOUR">#d92414</field></shadow>
        </value>
        <next><block type="plantoid_display"></block></next>
      </block>
      <sep gap="22"></sep>
      <block type="plantoid_set_pixel">
        <value name="PIXEL">
          <shadow type="plantoid_number"><field name="NUM">0</field></shadow>
        </value>
        <value name="COLOR">
          <shadow type="plantoid_colour_picker"><field name="COLOUR">#d92414</field></shadow>
        </value>
        <next><block type="plantoid_display"></block></next>
      </block>
      <sep gap="22"></sep>
      <block type="plantoid_set_pixel_xy">
        <value name="X">
          <shadow type="plantoid_number"><field name="NUM">0</field></shadow>
        </value>
        <value name="Y">
          <shadow type="plantoid_number"><field name="NUM">0</field></shadow>
        </value>
        <value name="COLOR">
          <shadow type="plantoid_colour_picker"><field name="COLOUR">#d92414</field></shadow>
        </value>
        <next><block type="plantoid_display"></block></next>
      </block>
      <sep gap="22"></sep>
      <block type="plantoid_display"></block>
    </xml>
  `,
  COLOR: `
    <xml>
      <block type="plantoid_colour_picker">
        <field name="COLOUR">#ff0000</field>
      </block>
      <sep gap="22"></sep>
      <block type="plantoid_random_colour"></block>
      <sep gap="22"></sep>
      <block type="plantoid_hsl_color">
        <value name="HUE"><shadow type="plantoid_number"><field name="NUM">0</field></shadow></value>
        <value name="SAT"><shadow type="plantoid_number"><field name="NUM">100</field></shadow></value>
        <value name="LIGHT"><shadow type="plantoid_number"><field name="NUM">50</field></shadow></value>
      </block>
    </xml>
  `,
  CONTROL: `
    <xml>
      <block type="plantoid_wait">
        <value name="SECONDS"><shadow type="plantoid_number"><field name="NUM">1</field></shadow></value>
      </block>
      <sep gap="22"></sep>
      <block type="plantoid_forever"></block>
      <sep gap="22"></sep>
      <block type="plantoid_repeat">
        <value name="TIMES"><shadow type="plantoid_number"><field name="NUM">3</field></shadow></value>
      </block>
    </xml>
  `,
  LOGIC: `
    <xml>
      <block type="plantoid_while">
        <value name="COND">
          <block type="plantoid_compare">
            <field name="OP">EQ</field>
            <value name="A"><shadow type="plantoid_number"><field name="NUM">0</field></shadow></value>
            <value name="B"><shadow type="plantoid_number"><field name="NUM">0</field></shadow></value>
          </block>
        </value>
      </block>
      <sep gap="22"></sep>
      <block type="plantoid_if_else">
        <value name="COND">
          <block type="plantoid_compare">
            <field name="OP">EQ</field>
            <value name="A"><shadow type="plantoid_number"><field name="NUM">1</field></shadow></value>
            <value name="B"><shadow type="plantoid_number"><field name="NUM">1</field></shadow></value>
          </block>
        </value>
      </block>
      <sep gap="22"></sep>
      <block type="plantoid_compare">
        <field name="OP">EQ</field>
        <value name="A"><shadow type="plantoid_number"><field name="NUM">1</field></shadow></value>
        <value name="B"><shadow type="plantoid_number"><field name="NUM">1</field></shadow></value>
      </block>
    </xml>
  `,
  MATH: `
    <xml>
      <block type="plantoid_number"><field name="NUM">22</field></block>
      <sep gap="22"></sep>
      <block type="plantoid_arithmetic">
        <field name="OP">ADD</field>
        <value name="A"><shadow type="plantoid_number"><field name="NUM">1</field></shadow></value>
        <value name="B"><shadow type="plantoid_number"><field name="NUM">1</field></shadow></value>
      </block>
      <sep gap="22"></sep>
      <block type="plantoid_random_int">
        <value name="FROM"><shadow type="plantoid_number"><field name="NUM">1</field></shadow></value>
        <value name="TO"><shadow type="plantoid_number"><field name="NUM">100</field></shadow></value>
      </block>
    </xml>
  `,
  VARIABLES: `
    <xml>
      <button text="Create variable..." callbackKey="CREATE_PLANTOID_VAR"></button>
      <sep gap="20"></sep>
      <block type="plantoid_var_set">
        <field name="VAR">x</field>
        <value name="VALUE"><shadow type="plantoid_number"><field name="NUM">0</field></shadow></value>
      </block>
      <sep gap="20"></sep>
      <block type="plantoid_var_change">
        <field name="VAR">x</field>
        <value name="DELTA"><shadow type="plantoid_number"><field name="NUM">1</field></shadow></value>
      </block>
      <sep gap="20"></sep>
      <block type="plantoid_var_get">
        <field name="VAR">x</field>
      </block>
    </xml>
  `
};

/**
 * Blockly XML presets for built-in Examples 1–11 (1–4 & 10–11 from the Technorama exhibit,
 * plus 5–9 community/creative light-show presets).
 */
const EXAMPLE_PRESETS_XML = {
  1: `
    <xml>
      <variables>
        <variable id="var_x">x</variable>
        <variable id="var_y">y</variable>
        <variable id="var_z">z</variable>
      </variables>
      <block type="plantoid_set_branch" x="48" y="48">
        <value name="BRANCH">
          <block type="plantoid_random_int">
            <value name="FROM"><shadow type="plantoid_number"><field name="NUM">0</field></shadow></value>
            <value name="TO"><shadow type="plantoid_number"><field name="NUM">21</field></shadow></value>
          </block>
        </value>
        <value name="COLOR">
          <block type="plantoid_random_colour"></block>
        </value>
        <next>
          <block type="plantoid_display">
            <next>
              <block type="plantoid_wait">
                <value name="SECONDS">
                  <shadow type="plantoid_number"><field name="NUM">0.5</field></shadow>
                </value>
              </block>
            </next>
          </block>
        </next>
      </block>
    </xml>
  `,
  2: `
    <xml>
      <variables>
        <variable id="var_x">x</variable>
        <variable id="var_y">y</variable>
        <variable id="var_z">z</variable>
      </variables>
      <block type="plantoid_var_set" x="48" y="32">
        <field name="VAR" id="var_x">x</field>
        <value name="VALUE"><shadow type="plantoid_number"><field name="NUM">0</field></shadow></value>
        <next>
          <block type="plantoid_var_set">
            <field name="VAR" id="var_y">y</field>
            <value name="VALUE"><shadow type="plantoid_number"><field name="NUM">0</field></shadow></value>
            <next>
              <block type="plantoid_while">
                <value name="COND">
                  <block type="plantoid_compare">
                    <field name="OP">LT</field>
                    <value name="A"><block type="plantoid_var_get"><field name="VAR" id="var_x">x</field></block></value>
                    <value name="B"><shadow type="plantoid_number"><field name="NUM">22</field></shadow></value>
                  </block>
                </value>
                <statement name="DO">
                  <block type="plantoid_set_branch">
                    <value name="BRANCH">
                      <block type="plantoid_var_get"><field name="VAR" id="var_x">x</field></block>
                    </value>
                    <value name="COLOR">
                      <block type="plantoid_hsl_color">
                        <value name="HUE"><block type="plantoid_var_get"><field name="VAR" id="var_y">y</field></block></value>
                        <value name="SAT"><shadow type="plantoid_number"><field name="NUM">100</field></shadow></value>
                        <value name="LIGHT"><shadow type="plantoid_number"><field name="NUM">50</field></shadow></value>
                      </block>
                    </value>
                    <next>
                      <block type="plantoid_display">
                        <next>
                          <block type="plantoid_var_change">
                            <field name="VAR" id="var_x">x</field>
                            <value name="DELTA"><shadow type="plantoid_number"><field name="NUM">1</field></shadow></value>
                            <next>
                              <block type="plantoid_var_change">
                                <field name="VAR" id="var_y">y</field>
                                <value name="DELTA"><shadow type="plantoid_number"><field name="NUM">15</field></shadow></value>
                                <next>
                                  <block type="plantoid_wait">
                                    <value name="SECONDS"><shadow type="plantoid_number"><field name="NUM">0.5</field></shadow></value>
                                  </block>
                                </next>
                              </block>
                            </next>
                          </block>
                        </next>
                      </block>
                    </next>
                  </block>
                </statement>
                <next>
                  <block type="plantoid_color_all">
                    <value name="COLOR">
                      <shadow type="plantoid_colour_picker"><field name="COLOUR">#000000</field></shadow>
                    </value>
                    <next>
                      <block type="plantoid_display">
                        <next>
                          <block type="plantoid_wait">
                            <value name="SECONDS"><shadow type="plantoid_number"><field name="NUM">1</field></shadow></value>
                          </block>
                        </next>
                      </block>
                    </next>
                  </block>
                </next>
              </block>
            </next>
          </block>
        </next>
      </block>
    </xml>
  `,
  3: `
    <xml>
      <variables>
        <variable id="var_x">x</variable>
        <variable id="var_y">y</variable>
        <variable id="var_z">z</variable>
      </variables>
      <block type="plantoid_var_set" x="48" y="32">
        <field name="VAR" id="var_x">x</field>
        <value name="VALUE"><shadow type="plantoid_number"><field name="NUM">25</field></shadow></value>
        <next>
          <block type="plantoid_repeat">
            <value name="TIMES"><shadow type="plantoid_number"><field name="NUM">26</field></shadow></value>
            <statement name="DO">
              <block type="plantoid_set_pixels_branches">
                <value name="P_FROM"><block type="plantoid_var_get"><field name="VAR" id="var_x">x</field></block></value>
                <value name="P_TO">
                  <block type="plantoid_arithmetic">
                    <field name="OP">ADD</field>
                    <value name="A"><block type="plantoid_var_get"><field name="VAR" id="var_x">x</field></block></value>
                    <value name="B"><shadow type="plantoid_number"><field name="NUM">2</field></shadow></value>
                  </block>
                </value>
                <value name="B_FROM"><shadow type="plantoid_number"><field name="NUM">0</field></shadow></value>
                <value name="B_TO"><shadow type="plantoid_number"><field name="NUM">21</field></shadow></value>
                <value name="COLOR"><block type="plantoid_random_colour"></block></value>
                <next>
                  <block type="plantoid_display">
                    <next>
                      <block type="plantoid_var_change">
                        <field name="VAR" id="var_x">x</field>
                        <value name="DELTA"><shadow type="plantoid_number"><field name="NUM">-1</field></shadow></value>
                        <next>
                          <block type="plantoid_wait">
                            <value name="SECONDS"><shadow type="plantoid_number"><field name="NUM">0.2</field></shadow></value>
                          </block>
                        </next>
                      </block>
                    </next>
                  </block>
                </next>
              </block>
            </statement>
            <next>
              <block type="plantoid_wait">
                <value name="SECONDS"><shadow type="plantoid_number"><field name="NUM">1</field></shadow></value>
                <next>
                  <block type="plantoid_color_all">
                    <value name="COLOR"><shadow type="plantoid_colour_picker"><field name="COLOUR">#000000</field></shadow></value>
                    <next>
                      <block type="plantoid_display">
                        <next>
                          <block type="plantoid_wait">
                            <value name="SECONDS"><shadow type="plantoid_number"><field name="NUM">1</field></shadow></value>
                          </block>
                        </next>
                      </block>
                    </next>
                  </block>
                </next>
              </block>
            </next>
          </block>
        </next>
      </block>
    </xml>
  `,
  4: `
    <xml>
      <variables>
        <variable id="var_x">x</variable>
        <variable id="var_y">y</variable>
        <variable id="var_z">z</variable>
      </variables>
      <block type="plantoid_var_set" x="40" y="20">
        <field name="VAR" id="var_x">x</field>
        <value name="VALUE"><shadow type="plantoid_number"><field name="NUM">0</field></shadow></value>
        <next>
          <block type="plantoid_var_set">
            <field name="VAR" id="var_y">y</field>
            <value name="VALUE"><shadow type="plantoid_number"><field name="NUM">0</field></shadow></value>
            <next>
              <block type="plantoid_var_set">
                <field name="VAR" id="var_z">z</field>
                <value name="VALUE"><shadow type="plantoid_number"><field name="NUM">0</field></shadow></value>
                <next>
                  <block type="plantoid_forever">
                    <statement name="DO">
                      <block type="plantoid_repeat">
                        <value name="TIMES"><shadow type="plantoid_number"><field name="NUM">28</field></shadow></value>
                        <statement name="DO">
                          <block type="plantoid_repeat">
                            <value name="TIMES"><shadow type="plantoid_number"><field name="NUM">22</field></shadow></value>
                            <statement name="DO">
                              <block type="plantoid_set_pixel_xy">
                                <value name="X"><block type="plantoid_var_get"><field name="VAR" id="var_x">x</field></block></value>
                                <value name="Y"><block type="plantoid_var_get"><field name="VAR" id="var_y">y</field></block></value>
                                <value name="COLOR">
                                  <block type="plantoid_hsl_color">
                                    <value name="HUE">
                                      <block type="plantoid_arithmetic">
                                        <field name="OP">ADD</field>
                                        <value name="A">
                                          <block type="plantoid_arithmetic">
                                            <field name="OP">MULTIPLY</field>
                                            <value name="A">
                                              <block type="plantoid_arithmetic">
                                                <field name="OP">MINUS</field>
                                                <value name="A"><block type="plantoid_var_get"><field name="VAR" id="var_x">x</field></block></value>
                                                <value name="B"><shadow type="plantoid_number"><field name="NUM">11</field></shadow></value>
                                              </block>
                                            </value>
                                            <value name="B">
                                              <block type="plantoid_arithmetic">
                                                <field name="OP">MINUS</field>
                                                <value name="A"><block type="plantoid_var_get"><field name="VAR" id="var_y">y</field></block></value>
                                                <value name="B"><shadow type="plantoid_number"><field name="NUM">7</field></shadow></value>
                                              </block>
                                            </value>
                                          </block>
                                        </value>
                                        <value name="B"><block type="plantoid_var_get"><field name="VAR" id="var_z">z</field></block></value>
                                      </block>
                                    </value>
                                    <value name="SAT"><shadow type="plantoid_number"><field name="NUM">100</field></shadow></value>
                                    <value name="LIGHT"><shadow type="plantoid_number"><field name="NUM">50</field></shadow></value>
                                  </block>
                                </value>
                                <next>
                                  <block type="plantoid_var_change">
                                    <field name="VAR" id="var_x">x</field>
                                    <value name="DELTA"><shadow type="plantoid_number"><field name="NUM">1</field></shadow></value>
                                  </block>
                                </next>
                              </block>
                            </statement>
                            <next>
                              <block type="plantoid_var_set">
                                <field name="VAR" id="var_x">x</field>
                                <value name="VALUE"><shadow type="plantoid_number"><field name="NUM">0</field></shadow></value>
                                <next>
                                  <block type="plantoid_var_change">
                                    <field name="VAR" id="var_y">y</field>
                                    <value name="DELTA"><shadow type="plantoid_number"><field name="NUM">1</field></shadow></value>
                                  </block>
                                </next>
                              </block>
                            </next>
                          </block>
                        </statement>
                        <next>
                          <block type="plantoid_var_set">
                            <field name="VAR" id="var_y">y</field>
                            <value name="VALUE"><shadow type="plantoid_number"><field name="NUM">0</field></shadow></value>
                            <next>
                              <block type="plantoid_var_change">
                                <field name="VAR" id="var_z">z</field>
                                <value name="DELTA"><shadow type="plantoid_number"><field name="NUM">1</field></shadow></value>
                                <next>
                                  <block type="plantoid_display"></block>
                                </next>
                              </block>
                            </next>
                          </block>
                        </next>
                      </block>
                    </statement>
                  </block>
                </next>
              </block>
            </next>
          </block>
        </next>
      </block>
    </xml>
  `,
  // EXAMPLE 5: Sap Flow & Canopy Bloom (Bioluminescent Growth from Trunk to Tips)
  5: `
    <xml>
      <variables>
        <variable id="var_x">x</variable>
        <variable id="var_y">y</variable>
        <variable id="var_z">z</variable>
      </variables>
      <block type="plantoid_var_set" x="44" y="28">
        <field name="VAR" id="var_y">y</field>
        <value name="VALUE"><shadow type="plantoid_number"><field name="NUM">0</field></shadow></value>
        <next>
          <block type="plantoid_repeat">
            <value name="TIMES"><shadow type="plantoid_number"><field name="NUM">26</field></shadow></value>
            <statement name="DO">
              <block type="plantoid_set_pixels_branches">
                <value name="P_FROM"><block type="plantoid_var_get"><field name="VAR" id="var_y">y</field></block></value>
                <value name="P_TO">
                  <block type="plantoid_arithmetic">
                    <field name="OP">ADD</field>
                    <value name="A"><block type="plantoid_var_get"><field name="VAR" id="var_y">y</field></block></value>
                    <value name="B"><shadow type="plantoid_number"><field name="NUM">2</field></shadow></value>
                  </block>
                </value>
                <value name="B_FROM"><shadow type="plantoid_number"><field name="NUM">0</field></shadow></value>
                <value name="B_TO"><shadow type="plantoid_number"><field name="NUM">21</field></shadow></value>
                <value name="COLOR">
                  <block type="plantoid_hsl_color">
                    <value name="HUE">
                      <block type="plantoid_arithmetic">
                        <field name="OP">ADD</field>
                        <value name="A"><shadow type="plantoid_number"><field name="NUM">95</field></shadow></value>
                        <value name="B">
                          <block type="plantoid_arithmetic">
                            <field name="OP">MULTIPLY</field>
                            <value name="A"><block type="plantoid_var_get"><field name="VAR" id="var_y">y</field></block></value>
                            <value name="B"><shadow type="plantoid_number"><field name="NUM">9</field></shadow></value>
                          </block>
                        </value>
                      </block>
                    </value>
                    <value name="SAT"><shadow type="plantoid_number"><field name="NUM">100</field></shadow></value>
                    <value name="LIGHT"><shadow type="plantoid_number"><field name="NUM">50</field></shadow></value>
                  </block>
                </value>
                <next>
                  <block type="plantoid_display">
                    <next>
                      <block type="plantoid_var_change">
                        <field name="VAR" id="var_y">y</field>
                        <value name="DELTA"><shadow type="plantoid_number"><field name="NUM">1</field></shadow></value>
                        <next>
                          <block type="plantoid_wait">
                            <value name="SECONDS"><shadow type="plantoid_number"><field name="NUM">0.1</field></shadow></value>
                          </block>
                        </next>
                      </block>
                    </next>
                  </block>
                </next>
              </block>
            </statement>
            <next>
              <block type="plantoid_wait">
                <value name="SECONDS"><shadow type="plantoid_number"><field name="NUM">0.8</field></shadow></value>
                <next>
                  <block type="plantoid_color_all">
                    <value name="COLOR"><shadow type="plantoid_colour_picker"><field name="COLOUR">#000000</field></shadow></value>
                    <next>
                      <block type="plantoid_display">
                        <next>
                          <block type="plantoid_wait">
                            <value name="SECONDS"><shadow type="plantoid_number"><field name="NUM">0.5</field></shadow></value>
                          </block>
                        </next>
                      </block>
                    </next>
                  </block>
                </next>
              </block>
            </next>
          </block>
        </next>
      </block>
    </xml>
  `,
  // EXAMPLE 6: Lightning Strike & Crown Shockwave
  6: `
    <xml>
      <variables>
        <variable id="var_x">x</variable>
        <variable id="var_y">y</variable>
        <variable id="var_z">z</variable>
      </variables>
      <block type="plantoid_color_all" x="44" y="24">
        <value name="COLOR"><shadow type="plantoid_colour_picker"><field name="COLOUR">#000000</field></shadow></value>
        <next>
          <block type="plantoid_display">
            <next>
              <block type="plantoid_var_set">
                <field name="VAR" id="var_y">y</field>
                <value name="VALUE"><shadow type="plantoid_number"><field name="NUM">25</field></shadow></value>
                <next>
                  <block type="plantoid_repeat">
                    <value name="TIMES"><shadow type="plantoid_number"><field name="NUM">9</field></shadow></value>
                    <statement name="DO">
                      <block type="plantoid_set_pixels_branches">
                        <value name="P_FROM"><block type="plantoid_var_get"><field name="VAR" id="var_y">y</field></block></value>
                        <value name="P_TO">
                          <block type="plantoid_arithmetic">
                            <field name="OP">ADD</field>
                            <value name="A"><block type="plantoid_var_get"><field name="VAR" id="var_y">y</field></block></value>
                            <value name="B"><shadow type="plantoid_number"><field name="NUM">2</field></shadow></value>
                          </block>
                        </value>
                        <value name="B_FROM"><shadow type="plantoid_number"><field name="NUM">10</field></shadow></value>
                        <value name="B_TO"><shadow type="plantoid_number"><field name="NUM">11</field></shadow></value>
                        <value name="COLOR"><shadow type="plantoid_colour_picker"><field name="COLOUR">#ffffff</field></shadow></value>
                        <next>
                          <block type="plantoid_display">
                            <next>
                              <block type="plantoid_var_change">
                                <field name="VAR" id="var_y">y</field>
                                <value name="DELTA"><shadow type="plantoid_number"><field name="NUM">-3</field></shadow></value>
                                <next>
                                  <block type="plantoid_wait">
                                    <value name="SECONDS"><shadow type="plantoid_number"><field name="NUM">0.03</field></shadow></value>
                                  </block>
                                </next>
                              </block>
                            </next>
                          </block>
                        </next>
                      </block>
                    </statement>
                    <next>
                      <block type="plantoid_color_all">
                        <value name="COLOR"><shadow type="plantoid_colour_picker"><field name="COLOUR">#c8f6ff</field></shadow></value>
                        <next>
                          <block type="plantoid_display">
                            <next>
                              <block type="plantoid_wait">
                                <value name="SECONDS"><shadow type="plantoid_number"><field name="NUM">0.08</field></shadow></value>
                                <next>
                                  <block type="plantoid_color_all">
                                    <value name="COLOR"><shadow type="plantoid_colour_picker"><field name="COLOUR">#000000</field></shadow></value>
                                    <next>
                                      <block type="plantoid_display">
                                        <next>
                                          <block type="plantoid_var_set">
                                            <field name="VAR" id="var_x">x</field>
                                            <value name="VALUE"><shadow type="plantoid_number"><field name="NUM">0</field></shadow></value>
                                            <next>
                                              <block type="plantoid_repeat">
                                                <value name="TIMES"><shadow type="plantoid_number"><field name="NUM">11</field></shadow></value>
                                                <statement name="DO">
                                                  <block type="plantoid_set_branch">
                                                    <value name="BRANCH">
                                                      <block type="plantoid_arithmetic">
                                                        <field name="OP">MINUS</field>
                                                        <value name="A"><shadow type="plantoid_number"><field name="NUM">10</field></shadow></value>
                                                        <value name="B"><block type="plantoid_var_get"><field name="VAR" id="var_x">x</field></block></value>
                                                      </block>
                                                    </value>
                                                    <value name="COLOR">
                                                      <block type="plantoid_hsl_color">
                                                        <value name="HUE">
                                                          <block type="plantoid_arithmetic">
                                                            <field name="OP">ADD</field>
                                                            <value name="A"><shadow type="plantoid_number"><field name="NUM">190</field></shadow></value>
                                                            <value name="B">
                                                              <block type="plantoid_arithmetic">
                                                                <field name="OP">MULTIPLY</field>
                                                                <value name="A"><block type="plantoid_var_get"><field name="VAR" id="var_x">x</field></block></value>
                                                                <value name="B"><shadow type="plantoid_number"><field name="NUM">5</field></shadow></value>
                                                              </block>
                                                            </value>
                                                          </block>
                                                        </value>
                                                        <value name="SAT"><shadow type="plantoid_number"><field name="NUM">100</field></shadow></value>
                                                        <value name="LIGHT"><shadow type="plantoid_number"><field name="NUM">50</field></shadow></value>
                                                      </block>
                                                    </value>
                                                    <next>
                                                      <block type="plantoid_set_branch">
                                                        <value name="BRANCH">
                                                          <block type="plantoid_arithmetic">
                                                            <field name="OP">ADD</field>
                                                            <value name="A"><shadow type="plantoid_number"><field name="NUM">11</field></shadow></value>
                                                            <value name="B"><block type="plantoid_var_get"><field name="VAR" id="var_x">x</field></block></value>
                                                          </block>
                                                        </value>
                                                        <value name="COLOR">
                                                          <block type="plantoid_hsl_color">
                                                            <value name="HUE">
                                                              <block type="plantoid_arithmetic">
                                                                <field name="OP">ADD</field>
                                                                <value name="A"><shadow type="plantoid_number"><field name="NUM">190</field></shadow></value>
                                                                <value name="B">
                                                                  <block type="plantoid_arithmetic">
                                                                    <field name="OP">MULTIPLY</field>
                                                                    <value name="A"><block type="plantoid_var_get"><field name="VAR" id="var_x">x</field></block></value>
                                                                    <value name="B"><shadow type="plantoid_number"><field name="NUM">5</field></shadow></value>
                                                                  </block>
                                                                </value>
                                                              </block>
                                                            </value>
                                                            <value name="SAT"><shadow type="plantoid_number"><field name="NUM">100</field></shadow></value>
                                                            <value name="LIGHT"><shadow type="plantoid_number"><field name="NUM">50</field></shadow></value>
                                                          </block>
                                                        </value>
                                                        <next>
                                                          <block type="plantoid_display">
                                                            <next>
                                                              <block type="plantoid_var_change">
                                                                <field name="VAR" id="var_x">x</field>
                                                                <value name="DELTA"><shadow type="plantoid_number"><field name="NUM">1</field></shadow></value>
                                                                <next>
                                                                  <block type="plantoid_wait">
                                                                    <value name="SECONDS"><shadow type="plantoid_number"><field name="NUM">0.05</field></shadow></value>
                                                                  </block>
                                                                </next>
                                                              </block>
                                                            </next>
                                                          </block>
                                                        </next>
                                                      </block>
                                                    </next>
                                                  </block>
                                                </statement>
                                                <next>
                                                  <block type="plantoid_wait">
                                                    <value name="SECONDS"><shadow type="plantoid_number"><field name="NUM">0.8</field></shadow></value>
                                                  </block>
                                                </next>
                                              </block>
                                            </next>
                                          </block>
                                        </next>
                                      </block>
                                    </next>
                                  </block>
                                </next>
                              </block>
                            </next>
                          </block>
                        </next>
                      </block>
                    </next>
                  </block>
                </next>
              </block>
            </next>
          </block>
        </next>
      </block>
    </xml>
  `,
  // EXAMPLE 7: Radial Heartbeat Pulse from the Central Fork (x=11, y=12)
  7: `
    <xml>
      <variables>
        <variable id="var_x">x</variable>
        <variable id="var_y">y</variable>
        <variable id="var_z">z</variable>
      </variables>
      <block type="plantoid_var_set" x="40" y="20">
        <field name="VAR" id="var_x">x</field>
        <value name="VALUE"><shadow type="plantoid_number"><field name="NUM">0</field></shadow></value>
        <next>
          <block type="plantoid_var_set">
            <field name="VAR" id="var_y">y</field>
            <value name="VALUE"><shadow type="plantoid_number"><field name="NUM">0</field></shadow></value>
            <next>
              <block type="plantoid_var_set">
                <field name="VAR" id="var_z">z</field>
                <value name="VALUE"><shadow type="plantoid_number"><field name="NUM">0</field></shadow></value>
                <next>
                  <block type="plantoid_forever">
                    <statement name="DO">
                      <block type="plantoid_repeat">
                        <value name="TIMES"><shadow type="plantoid_number"><field name="NUM">28</field></shadow></value>
                        <statement name="DO">
                          <block type="plantoid_repeat">
                            <value name="TIMES"><shadow type="plantoid_number"><field name="NUM">22</field></shadow></value>
                            <statement name="DO">
                              <block type="plantoid_set_pixel_xy">
                                <value name="X"><block type="plantoid_var_get"><field name="VAR" id="var_x">x</field></block></value>
                                <value name="Y"><block type="plantoid_var_get"><field name="VAR" id="var_y">y</field></block></value>
                                <value name="COLOR">
                                  <block type="plantoid_hsl_color">
                                    <value name="HUE">
                                      <block type="plantoid_arithmetic">
                                        <field name="OP">ADD</field>
                                        <value name="A">
                                          <block type="plantoid_arithmetic">
                                            <field name="OP">ADD</field>
                                            <value name="A">
                                              <block type="plantoid_arithmetic">
                                                <field name="OP">MULTIPLY</field>
                                                <value name="A">
                                                  <block type="plantoid_arithmetic">
                                                    <field name="OP">MINUS</field>
                                                    <value name="A"><block type="plantoid_var_get"><field name="VAR" id="var_x">x</field></block></value>
                                                    <value name="B"><shadow type="plantoid_number"><field name="NUM">11</field></shadow></value>
                                                  </block>
                                                </value>
                                                <value name="B">
                                                  <block type="plantoid_arithmetic">
                                                    <field name="OP">MINUS</field>
                                                    <value name="A"><block type="plantoid_var_get"><field name="VAR" id="var_x">x</field></block></value>
                                                    <value name="B"><shadow type="plantoid_number"><field name="NUM">11</field></shadow></value>
                                                  </block>
                                                </value>
                                              </block>
                                            </value>
                                            <value name="B">
                                              <block type="plantoid_arithmetic">
                                                <field name="OP">MULTIPLY</field>
                                                <value name="A">
                                                  <block type="plantoid_arithmetic">
                                                    <field name="OP">MINUS</field>
                                                    <value name="A"><block type="plantoid_var_get"><field name="VAR" id="var_y">y</field></block></value>
                                                    <value name="B"><shadow type="plantoid_number"><field name="NUM">12</field></shadow></value>
                                                  </block>
                                                </value>
                                                <value name="B">
                                                  <block type="plantoid_arithmetic">
                                                    <field name="OP">MINUS</field>
                                                    <value name="A"><block type="plantoid_var_get"><field name="VAR" id="var_y">y</field></block></value>
                                                    <value name="B"><shadow type="plantoid_number"><field name="NUM">12</field></shadow></value>
                                                  </block>
                                                </value>
                                              </block>
                                            </value>
                                          </block>
                                        </value>
                                        <value name="B"><block type="plantoid_var_get"><field name="VAR" id="var_z">z</field></block></value>
                                      </block>
                                    </value>
                                    <value name="SAT"><shadow type="plantoid_number"><field name="NUM">100</field></shadow></value>
                                    <value name="LIGHT"><shadow type="plantoid_number"><field name="NUM">50</field></shadow></value>
                                  </block>
                                </value>
                                <next>
                                  <block type="plantoid_var_change">
                                    <field name="VAR" id="var_x">x</field>
                                    <value name="DELTA"><shadow type="plantoid_number"><field name="NUM">1</field></shadow></value>
                                  </block>
                                </next>
                              </block>
                            </statement>
                            <next>
                              <block type="plantoid_var_set">
                                <field name="VAR" id="var_x">x</field>
                                <value name="VALUE"><shadow type="plantoid_number"><field name="NUM">0</field></shadow></value>
                                <next>
                                  <block type="plantoid_var_change">
                                    <field name="VAR" id="var_y">y</field>
                                    <value name="DELTA"><shadow type="plantoid_number"><field name="NUM">1</field></shadow></value>
                                  </block>
                                </next>
                              </block>
                            </next>
                          </block>
                        </statement>
                        <next>
                          <block type="plantoid_var_set">
                            <field name="VAR" id="var_y">y</field>
                            <value name="VALUE"><shadow type="plantoid_number"><field name="NUM">0</field></shadow></value>
                            <next>
                              <block type="plantoid_var_change">
                                <field name="VAR" id="var_z">z</field>
                                <value name="DELTA"><shadow type="plantoid_number"><field name="NUM">-6</field></shadow></value>
                                <next>
                                  <block type="plantoid_display"></block>
                                </next>
                              </block>
                            </next>
                          </block>
                        </next>
                      </block>
                    </statement>
                  </block>
                </next>
              </block>
            </next>
          </block>
        </next>
      </block>
    </xml>
  `,
  // EXAMPLE 8: Enchanted Twilight Forest & Swarming Fireflies with Halos & Starbursts
  8: `
    <xml>
      <variables>
        <variable id="var_x">x</variable>
        <variable id="var_y">y</variable>
        <variable id="var_z">z</variable>
      </variables>
      <block type="plantoid_var_set" x="40" y="20">
        <field name="VAR" id="var_y">y</field>
        <value name="VALUE"><shadow type="plantoid_number"><field name="NUM">0</field></shadow></value>
        <next>
          <block type="plantoid_repeat">
            <value name="TIMES"><shadow type="plantoid_number"><field name="NUM">28</field></shadow></value>
            <statement name="DO">
              <block type="plantoid_set_pixels_branches">
                <value name="P_FROM"><block type="plantoid_var_get"><field name="VAR" id="var_y">y</field></block></value>
                <value name="P_TO"><block type="plantoid_var_get"><field name="VAR" id="var_y">y</field></block></value>
                <value name="B_FROM"><shadow type="plantoid_number"><field name="NUM">0</field></shadow></value>
                <value name="B_TO"><shadow type="plantoid_number"><field name="NUM">21</field></shadow></value>
                <value name="COLOR">
                  <block type="plantoid_hsl_color">
                    <value name="HUE">
                      <block type="plantoid_arithmetic">
                        <field name="OP">ADD</field>
                        <value name="A"><shadow type="plantoid_number"><field name="NUM">150</field></shadow></value>
                        <value name="B">
                          <block type="plantoid_arithmetic">
                            <field name="OP">MULTIPLY</field>
                            <value name="A"><block type="plantoid_var_get"><field name="VAR" id="var_y">y</field></block></value>
                            <value name="B"><shadow type="plantoid_number"><field name="NUM">4</field></shadow></value>
                          </block>
                        </value>
                      </block>
                    </value>
                    <value name="SAT"><shadow type="plantoid_number"><field name="NUM">85</field></shadow></value>
                    <value name="LIGHT"><shadow type="plantoid_number"><field name="NUM">12</field></shadow></value>
                  </block>
                </value>
                <next>
                  <block type="plantoid_var_change">
                    <field name="VAR" id="var_y">y</field>
                    <value name="DELTA"><shadow type="plantoid_number"><field name="NUM">1</field></shadow></value>
                  </block>
                </next>
              </block>
            </statement>
            <next>
              <block type="plantoid_display">
                <next>
                  <block type="plantoid_repeat">
                    <value name="TIMES"><shadow type="plantoid_number"><field name="NUM">12</field></shadow></value>
                    <statement name="DO">
                      <block type="plantoid_var_set">
                        <field name="VAR" id="var_x">x</field>
                        <value name="VALUE">
                          <block type="plantoid_random_int">
                            <value name="FROM"><shadow type="plantoid_number"><field name="NUM">2</field></shadow></value>
                            <value name="TO"><shadow type="plantoid_number"><field name="NUM">19</field></shadow></value>
                          </block>
                        </value>
                        <next>
                          <block type="plantoid_var_set">
                            <field name="VAR" id="var_y">y</field>
                            <value name="VALUE">
                              <block type="plantoid_random_int">
                                <value name="FROM"><shadow type="plantoid_number"><field name="NUM">1</field></shadow></value>
                                <value name="TO"><shadow type="plantoid_number"><field name="NUM">15</field></shadow></value>
                              </block>
                            </value>
                            <next>
                              <block type="plantoid_var_set">
                                <field name="VAR" id="var_z">z</field>
                                <value name="VALUE">
                                  <block type="plantoid_random_int">
                                    <value name="FROM"><shadow type="plantoid_number"><field name="NUM">45</field></shadow></value>
                                    <value name="TO"><shadow type="plantoid_number"><field name="NUM">165</field></shadow></value>
                                  </block>
                                </value>
                                <next>
                                  <block type="plantoid_repeat">
                                    <value name="TIMES"><shadow type="plantoid_number"><field name="NUM">7</field></shadow></value>
                                    <statement name="DO">
                                      <block type="plantoid_set_pixels_branches">
                                        <value name="P_FROM"><block type="plantoid_var_get"><field name="VAR" id="var_y">y</field></block></value>
                                        <value name="P_TO">
                                          <block type="plantoid_arithmetic">
                                            <field name="OP">ADD</field>
                                            <value name="A"><block type="plantoid_var_get"><field name="VAR" id="var_y">y</field></block></value>
                                            <value name="B"><shadow type="plantoid_number"><field name="NUM">1</field></shadow></value>
                                          </block>
                                        </value>
                                        <value name="B_FROM">
                                          <block type="plantoid_arithmetic">
                                            <field name="OP">MINUS</field>
                                            <value name="A"><block type="plantoid_var_get"><field name="VAR" id="var_x">x</field></block></value>
                                            <value name="B"><shadow type="plantoid_number"><field name="NUM">1</field></shadow></value>
                                          </block>
                                        </value>
                                        <value name="B_TO">
                                          <block type="plantoid_arithmetic">
                                            <field name="OP">ADD</field>
                                            <value name="A"><block type="plantoid_var_get"><field name="VAR" id="var_x">x</field></block></value>
                                            <value name="B"><shadow type="plantoid_number"><field name="NUM">1</field></shadow></value>
                                          </block>
                                        </value>
                                        <value name="COLOR">
                                          <block type="plantoid_hsl_color">
                                            <value name="HUE"><block type="plantoid_var_get"><field name="VAR" id="var_z">z</field></block></value>
                                            <value name="SAT"><shadow type="plantoid_number"><field name="NUM">100</field></shadow></value>
                                            <value name="LIGHT"><shadow type="plantoid_number"><field name="NUM">32</field></shadow></value>
                                          </block>
                                        </value>
                                        <next>
                                          <block type="plantoid_set_pixel_xy">
                                            <value name="X"><block type="plantoid_var_get"><field name="VAR" id="var_x">x</field></block></value>
                                            <value name="Y">
                                              <block type="plantoid_arithmetic">
                                                <field name="OP">ADD</field>
                                                <value name="A"><block type="plantoid_var_get"><field name="VAR" id="var_y">y</field></block></value>
                                                <value name="B"><shadow type="plantoid_number"><field name="NUM">1</field></shadow></value>
                                              </block>
                                            </value>
                                            <value name="COLOR">
                                              <block type="plantoid_hsl_color">
                                                <value name="HUE"><block type="plantoid_var_get"><field name="VAR" id="var_z">z</field></block></value>
                                                <value name="SAT"><shadow type="plantoid_number"><field name="NUM">100</field></shadow></value>
                                                <value name="LIGHT"><shadow type="plantoid_number"><field name="NUM">78</field></shadow></value>
                                              </block>
                                            </value>
                                            <next>
                                              <block type="plantoid_display">
                                                <next>
                                                  <block type="plantoid_wait">
                                                    <value name="SECONDS"><shadow type="plantoid_number"><field name="NUM">0.05</field></shadow></value>
                                                    <next>
                                                      <block type="plantoid_set_pixels_branches">
                                                        <value name="P_FROM"><block type="plantoid_var_get"><field name="VAR" id="var_y">y</field></block></value>
                                                        <value name="P_TO">
                                                          <block type="plantoid_arithmetic">
                                                            <field name="OP">ADD</field>
                                                            <value name="A"><block type="plantoid_var_get"><field name="VAR" id="var_y">y</field></block></value>
                                                            <value name="B"><shadow type="plantoid_number"><field name="NUM">1</field></shadow></value>
                                                          </block>
                                                        </value>
                                                        <value name="B_FROM">
                                                          <block type="plantoid_arithmetic">
                                                            <field name="OP">MINUS</field>
                                                            <value name="A"><block type="plantoid_var_get"><field name="VAR" id="var_x">x</field></block></value>
                                                            <value name="B"><shadow type="plantoid_number"><field name="NUM">1</field></shadow></value>
                                                          </block>
                                                        </value>
                                                        <value name="B_TO">
                                                          <block type="plantoid_arithmetic">
                                                            <field name="OP">ADD</field>
                                                            <value name="A"><block type="plantoid_var_get"><field name="VAR" id="var_x">x</field></block></value>
                                                            <value name="B"><shadow type="plantoid_number"><field name="NUM">1</field></shadow></value>
                                                          </block>
                                                        </value>
                                                        <value name="COLOR">
                                                          <block type="plantoid_hsl_color">
                                                            <value name="HUE">
                                                              <block type="plantoid_arithmetic">
                                                                <field name="OP">ADD</field>
                                                                <value name="A"><shadow type="plantoid_number"><field name="NUM">150</field></shadow></value>
                                                                <value name="B">
                                                                  <block type="plantoid_arithmetic">
                                                                    <field name="OP">MULTIPLY</field>
                                                                    <value name="A"><block type="plantoid_var_get"><field name="VAR" id="var_y">y</field></block></value>
                                                                    <value name="B"><shadow type="plantoid_number"><field name="NUM">4</field></shadow></value>
                                                                  </block>
                                                                </value>
                                                              </block>
                                                            </value>
                                                            <value name="SAT"><shadow type="plantoid_number"><field name="NUM">85</field></shadow></value>
                                                            <value name="LIGHT"><shadow type="plantoid_number"><field name="NUM">12</field></shadow></value>
                                                          </block>
                                                        </value>
                                                        <next>
                                                          <block type="plantoid_var_change">
                                                            <field name="VAR" id="var_y">y</field>
                                                            <value name="DELTA"><shadow type="plantoid_number"><field name="NUM">1</field></shadow></value>
                                                            <next>
                                                              <block type="plantoid_var_change">
                                                                <field name="VAR" id="var_x">x</field>
                                                                <value name="DELTA">
                                                                  <block type="plantoid_random_int">
                                                                    <value name="FROM"><shadow type="plantoid_number"><field name="NUM">-1</field></shadow></value>
                                                                    <value name="TO"><shadow type="plantoid_number"><field name="NUM">1</field></shadow></value>
                                                                  </block>
                                                                </value>
                                                              </block>
                                                            </next>
                                                          </block>
                                                        </next>
                                                      </block>
                                                    </next>
                                                  </block>
                                                </next>
                                              </block>
                                            </next>
                                          </block>
                                        </next>
                                      </block>
                                    </statement>
                                    <next>
                                      <block type="plantoid_set_pixels_branches">
                                        <value name="P_FROM"><block type="plantoid_var_get"><field name="VAR" id="var_y">y</field></block></value>
                                        <value name="P_TO">
                                          <block type="plantoid_arithmetic">
                                            <field name="OP">ADD</field>
                                            <value name="A"><block type="plantoid_var_get"><field name="VAR" id="var_y">y</field></block></value>
                                            <value name="B"><shadow type="plantoid_number"><field name="NUM">2</field></shadow></value>
                                          </block>
                                        </value>
                                        <value name="B_FROM">
                                          <block type="plantoid_arithmetic">
                                            <field name="OP">MINUS</field>
                                            <value name="A"><block type="plantoid_var_get"><field name="VAR" id="var_x">x</field></block></value>
                                            <value name="B"><shadow type="plantoid_number"><field name="NUM">1</field></shadow></value>
                                          </block>
                                        </value>
                                        <value name="B_TO">
                                          <block type="plantoid_arithmetic">
                                            <field name="OP">ADD</field>
                                            <value name="A"><block type="plantoid_var_get"><field name="VAR" id="var_x">x</field></block></value>
                                            <value name="B"><shadow type="plantoid_number"><field name="NUM">1</field></shadow></value>
                                          </block>
                                        </value>
                                        <value name="COLOR"><shadow type="plantoid_colour_picker"><field name="COLOUR">#fff3a1</field></shadow></value>
                                        <next>
                                          <block type="plantoid_display">
                                            <next>
                                              <block type="plantoid_wait">
                                                <value name="SECONDS"><shadow type="plantoid_number"><field name="NUM">0.08</field></shadow></value>
                                                <next>
                                                  <block type="plantoid_set_pixel_xy">
                                                    <value name="X"><block type="plantoid_var_get"><field name="VAR" id="var_x">x</field></block></value>
                                                    <value name="Y">
                                                      <block type="plantoid_arithmetic">
                                                        <field name="OP">ADD</field>
                                                        <value name="A"><block type="plantoid_var_get"><field name="VAR" id="var_y">y</field></block></value>
                                                        <value name="B"><shadow type="plantoid_number"><field name="NUM">1</field></shadow></value>
                                                      </block>
                                                    </value>
                                                    <value name="COLOR">
                                                      <block type="plantoid_hsl_color">
                                                        <value name="HUE"><block type="plantoid_var_get"><field name="VAR" id="var_z">z</field></block></value>
                                                        <value name="SAT"><shadow type="plantoid_number"><field name="NUM">100</field></shadow></value>
                                                        <value name="LIGHT"><shadow type="plantoid_number"><field name="NUM">55</field></shadow></value>
                                                      </block>
                                                    </value>
                                                    <next>
                                                      <block type="plantoid_display"></block>
                                                    </next>
                                                  </block>
                                                </next>
                                              </block>
                                            </next>
                                          </block>
                                        </next>
                                      </block>
                                    </next>
                                  </block>
                                </next>
                              </block>
                            </next>
                          </block>
                        </next>
                      </block>
                    </statement>
                  </block>
                </next>
              </block>
            </next>
          </block>
        </next>
      </block>
    </xml>
  `,
  // EXAMPLE 9: Pixel-by-Pixel White Drops Filling Individual Branches, Then Red Drops Subtracting Them
  9: `
    <xml>
      <variables>
        <variable id="var_x">x</variable>
        <variable id="var_y">y</variable>
        <variable id="var_z">z</variable>
      </variables>
      <block type="plantoid_color_all" x="40" y="20">
        <value name="COLOR"><shadow type="plantoid_colour_picker"><field name="COLOUR">#000000</field></shadow></value>
        <next>
          <block type="plantoid_display">
            <next>
              <block type="plantoid_var_set">
                <field name="VAR" id="var_x">x</field>
                <value name="VALUE"><shadow type="plantoid_number"><field name="NUM">0</field></shadow></value>
                <next>
                  <block type="plantoid_var_set">
                    <field name="VAR" id="var_z">z</field>
                    <value name="VALUE"><shadow type="plantoid_number"><field name="NUM">0</field></shadow></value>
                    <next>
                      <block type="plantoid_while">
                        <value name="COND">
                          <block type="plantoid_compare">
                            <field name="OP">LT</field>
                            <value name="A"><block type="plantoid_var_get"><field name="VAR" id="var_z">z</field></block></value>
                            <value name="B"><shadow type="plantoid_number"><field name="NUM">28</field></shadow></value>
                          </block>
                        </value>
                        <statement name="DO">
                          <block type="plantoid_repeat">
                            <value name="TIMES"><shadow type="plantoid_number"><field name="NUM">22</field></shadow></value>
                            <statement name="DO">
                              <block type="plantoid_var_set">
                                <field name="VAR" id="var_y">y</field>
                                <value name="VALUE"><shadow type="plantoid_number"><field name="NUM">27</field></shadow></value>
                                <next>
                                  <block type="plantoid_while">
                                    <value name="COND">
                                      <block type="plantoid_compare">
                                        <field name="OP">GT</field>
                                        <value name="A"><block type="plantoid_var_get"><field name="VAR" id="var_y">y</field></block></value>
                                        <value name="B"><block type="plantoid_var_get"><field name="VAR" id="var_z">z</field></block></value>
                                      </block>
                                    </value>
                                    <statement name="DO">
                                      <block type="plantoid_set_pixel_xy">
                                        <value name="X"><block type="plantoid_var_get"><field name="VAR" id="var_x">x</field></block></value>
                                        <value name="Y"><block type="plantoid_var_get"><field name="VAR" id="var_y">y</field></block></value>
                                        <value name="COLOR"><shadow type="plantoid_colour_picker"><field name="COLOUR">#ffffff</field></shadow></value>
                                        <next>
                                          <block type="plantoid_display">
                                            <next>
                                              <block type="plantoid_wait">
                                                <value name="SECONDS"><shadow type="plantoid_number"><field name="NUM">0.008</field></shadow></value>
                                                <next>
                                                  <block type="plantoid_set_pixel_xy">
                                                    <value name="X"><block type="plantoid_var_get"><field name="VAR" id="var_x">x</field></block></value>
                                                    <value name="Y"><block type="plantoid_var_get"><field name="VAR" id="var_y">y</field></block></value>
                                                    <value name="COLOR"><shadow type="plantoid_colour_picker"><field name="COLOUR">#000000</field></shadow></value>
                                                    <next>
                                                      <block type="plantoid_var_change">
                                                        <field name="VAR" id="var_y">y</field>
                                                        <value name="DELTA"><shadow type="plantoid_number"><field name="NUM">-1</field></shadow></value>
                                                      </block>
                                                    </next>
                                                  </block>
                                                </next>
                                              </block>
                                            </next>
                                          </block>
                                        </next>
                                      </block>
                                    </statement>
                                    <next>
                                      <block type="plantoid_set_pixel_xy">
                                        <value name="X"><block type="plantoid_var_get"><field name="VAR" id="var_x">x</field></block></value>
                                        <value name="Y"><block type="plantoid_var_get"><field name="VAR" id="var_z">z</field></block></value>
                                        <value name="COLOR"><shadow type="plantoid_colour_picker"><field name="COLOUR">#ffffff</field></shadow></value>
                                        <next>
                                          <block type="plantoid_display">
                                            <next>
                                              <block type="plantoid_var_change">
                                                <field name="VAR" id="var_x">x</field>
                                                <value name="DELTA"><shadow type="plantoid_number"><field name="NUM">7</field></shadow></value>
                                                <next>
                                                  <block type="plantoid_if_else">
                                                    <value name="COND">
                                                      <block type="plantoid_compare">
                                                        <field name="OP">GTE</field>
                                                        <value name="A"><block type="plantoid_var_get"><field name="VAR" id="var_x">x</field></block></value>
                                                        <value name="B"><shadow type="plantoid_number"><field name="NUM">22</field></shadow></value>
                                                      </block>
                                                    </value>
                                                    <statement name="DO">
                                                      <block type="plantoid_var_change">
                                                        <field name="VAR" id="var_x">x</field>
                                                        <value name="DELTA"><shadow type="plantoid_number"><field name="NUM">-22</field></shadow></value>
                                                      </block>
                                                    </statement>
                                                  </block>
                                                </next>
                                              </block>
                                            </next>
                                          </block>
                                        </next>
                                      </block>
                                    </next>
                                  </block>
                                </next>
                              </block>
                            </statement>
                            <next>
                              <block type="plantoid_var_change">
                                <field name="VAR" id="var_z">z</field>
                                <value name="DELTA"><shadow type="plantoid_number"><field name="NUM">1</field></shadow></value>
                              </block>
                            </next>
                          </block>
                        </statement>
                        <next>
                          <block type="plantoid_var_set">
                            <field name="VAR" id="var_z">z</field>
                            <value name="VALUE"><shadow type="plantoid_number"><field name="NUM">27</field></shadow></value>
                            <next>
                              <block type="plantoid_while">
                                <value name="COND">
                                  <block type="plantoid_compare">
                                    <field name="OP">GTE</field>
                                    <value name="A"><block type="plantoid_var_get"><field name="VAR" id="var_z">z</field></block></value>
                                    <value name="B"><shadow type="plantoid_number"><field name="NUM">0</field></shadow></value>
                                  </block>
                                </value>
                                <statement name="DO">
                                  <block type="plantoid_repeat">
                                    <value name="TIMES"><shadow type="plantoid_number"><field name="NUM">22</field></shadow></value>
                                    <statement name="DO">
                                      <block type="plantoid_var_set">
                                        <field name="VAR" id="var_y">y</field>
                                        <value name="VALUE"><shadow type="plantoid_number"><field name="NUM">27</field></shadow></value>
                                        <next>
                                          <block type="plantoid_while">
                                            <value name="COND">
                                              <block type="plantoid_compare">
                                                <field name="OP">GT</field>
                                                <value name="A"><block type="plantoid_var_get"><field name="VAR" id="var_y">y</field></block></value>
                                                <value name="B"><block type="plantoid_var_get"><field name="VAR" id="var_z">z</field></block></value>
                                              </block>
                                            </value>
                                            <statement name="DO">
                                              <block type="plantoid_set_pixel_xy">
                                                <value name="X"><block type="plantoid_var_get"><field name="VAR" id="var_x">x</field></block></value>
                                                <value name="Y"><block type="plantoid_var_get"><field name="VAR" id="var_y">y</field></block></value>
                                                <value name="COLOR"><shadow type="plantoid_colour_picker"><field name="COLOUR">#ff0000</field></shadow></value>
                                                <next>
                                                  <block type="plantoid_display">
                                                    <next>
                                                      <block type="plantoid_wait">
                                                        <value name="SECONDS"><shadow type="plantoid_number"><field name="NUM">0.008</field></shadow></value>
                                                        <next>
                                                          <block type="plantoid_set_pixel_xy">
                                                            <value name="X"><block type="plantoid_var_get"><field name="VAR" id="var_x">x</field></block></value>
                                                            <value name="Y"><block type="plantoid_var_get"><field name="VAR" id="var_y">y</field></block></value>
                                                            <value name="COLOR"><shadow type="plantoid_colour_picker"><field name="COLOUR">#000000</field></shadow></value>
                                                            <next>
                                                              <block type="plantoid_var_change">
                                                                <field name="VAR" id="var_y">y</field>
                                                                <value name="DELTA"><shadow type="plantoid_number"><field name="NUM">-1</field></shadow></value>
                                                              </block>
                                                            </next>
                                                          </block>
                                                        </next>
                                                      </block>
                                                    </next>
                                                  </block>
                                                </next>
                                              </block>
                                            </statement>
                                            <next>
                                              <block type="plantoid_set_pixel_xy">
                                                <value name="X"><block type="plantoid_var_get"><field name="VAR" id="var_x">x</field></block></value>
                                                <value name="Y"><block type="plantoid_var_get"><field name="VAR" id="var_z">z</field></block></value>
                                                <value name="COLOR"><shadow type="plantoid_colour_picker"><field name="COLOUR">#ff0000</field></shadow></value>
                                                <next>
                                                  <block type="plantoid_display">
                                                    <next>
                                                      <block type="plantoid_wait">
                                                        <value name="SECONDS"><shadow type="plantoid_number"><field name="NUM">0.012</field></shadow></value>
                                                        <next>
                                                          <block type="plantoid_set_pixel_xy">
                                                            <value name="X"><block type="plantoid_var_get"><field name="VAR" id="var_x">x</field></block></value>
                                                            <value name="Y"><block type="plantoid_var_get"><field name="VAR" id="var_z">z</field></block></value>
                                                            <value name="COLOR"><shadow type="plantoid_colour_picker"><field name="COLOUR">#000000</field></shadow></value>
                                                            <next>
                                                              <block type="plantoid_display">
                                                                <next>
                                                                  <block type="plantoid_var_change">
                                                                    <field name="VAR" id="var_x">x</field>
                                                                    <value name="DELTA"><shadow type="plantoid_number"><field name="NUM">7</field></shadow></value>
                                                                    <next>
                                                                      <block type="plantoid_if_else">
                                                                        <value name="COND">
                                                                          <block type="plantoid_compare">
                                                                            <field name="OP">GTE</field>
                                                                            <value name="A"><block type="plantoid_var_get"><field name="VAR" id="var_x">x</field></block></value>
                                                                            <value name="B"><shadow type="plantoid_number"><field name="NUM">22</field></shadow></value>
                                                                          </block>
                                                                        </value>
                                                                        <statement name="DO">
                                                                          <block type="plantoid_var_change">
                                                                            <field name="VAR" id="var_x">x</field>
                                                                            <value name="DELTA"><shadow type="plantoid_number"><field name="NUM">-22</field></shadow></value>
                                                                          </block>
                                                                        </statement>
                                                                      </block>
                                                                    </next>
                                                                  </block>
                                                                </next>
                                                              </block>
                                                            </next>
                                                          </block>
                                                        </next>
                                                      </block>
                                                    </next>
                                                  </block>
                                                </next>
                                              </block>
                                            </next>
                                          </block>
                                        </next>
                                      </block>
                                    </statement>
                                    <next>
                                      <block type="plantoid_var_change">
                                        <field name="VAR" id="var_z">z</field>
                                        <value name="DELTA"><shadow type="plantoid_number"><field name="NUM">-1</field></shadow></value>
                                      </block>
                                    </next>
                                  </block>
                                </statement>
                              </block>
                            </next>
                          </block>
                        </next>
                      </block>
                    </next>
                  </block>
                </next>
              </block>
            </next>
          </block>
        </next>
      </block>
    </xml>
  `,
  // EXAMPLE 10: Power Harmonic Shimmer ((x + 10) * y^10 + z)
  10: `
    <xml>
      <variables>
        <variable id="var_x">x</variable>
        <variable id="var_y">y</variable>
        <variable id="var_z">z</variable>
      </variables>
      <block type="plantoid_var_set" x="40" y="20">
        <field name="VAR" id="var_x">x</field>
        <value name="VALUE"><shadow type="plantoid_number"><field name="NUM">0</field></shadow></value>
        <next>
          <block type="plantoid_var_set">
            <field name="VAR" id="var_y">y</field>
            <value name="VALUE"><shadow type="plantoid_number"><field name="NUM">0</field></shadow></value>
            <next>
              <block type="plantoid_var_set">
                <field name="VAR" id="var_z">z</field>
                <value name="VALUE"><shadow type="plantoid_number"><field name="NUM">0</field></shadow></value>
                <next>
                  <block type="plantoid_forever">
                    <statement name="DO">
                      <block type="plantoid_repeat">
                        <value name="TIMES"><shadow type="plantoid_number"><field name="NUM">28</field></shadow></value>
                        <statement name="DO">
                          <block type="plantoid_repeat">
                            <value name="TIMES"><shadow type="plantoid_number"><field name="NUM">22</field></shadow></value>
                            <statement name="DO">
                              <block type="plantoid_set_pixel_xy">
                                <value name="X"><block type="plantoid_var_get"><field name="VAR" id="var_x">x</field></block></value>
                                <value name="Y"><block type="plantoid_var_get"><field name="VAR" id="var_y">y</field></block></value>
                                <value name="COLOR">
                                  <block type="plantoid_hsl_color">
                                    <value name="HUE">
                                      <block type="plantoid_arithmetic">
                                        <field name="OP">ADD</field>
                                        <value name="A">
                                          <block type="plantoid_arithmetic">
                                            <field name="OP">MULTIPLY</field>
                                            <value name="A">
                                              <block type="plantoid_arithmetic">
                                                <field name="OP">ADD</field>
                                                <value name="A"><block type="plantoid_var_get"><field name="VAR" id="var_x">x</field></block></value>
                                                <value name="B"><shadow type="plantoid_number"><field name="NUM">10</field></shadow></value>
                                              </block>
                                            </value>
                                            <value name="B">
                                              <block type="plantoid_arithmetic">
                                                <field name="OP">POWER</field>
                                                <value name="A"><block type="plantoid_var_get"><field name="VAR" id="var_y">y</field></block></value>
                                                <value name="B"><shadow type="plantoid_number"><field name="NUM">10</field></shadow></value>
                                              </block>
                                            </value>
                                          </block>
                                        </value>
                                        <value name="B"><block type="plantoid_var_get"><field name="VAR" id="var_z">z</field></block></value>
                                      </block>
                                    </value>
                                    <value name="SAT"><shadow type="plantoid_number"><field name="NUM">100</field></shadow></value>
                                    <value name="LIGHT"><shadow type="plantoid_number"><field name="NUM">50</field></shadow></value>
                                  </block>
                                </value>
                                <next>
                                  <block type="plantoid_var_change">
                                    <field name="VAR" id="var_x">x</field>
                                    <value name="DELTA"><shadow type="plantoid_number"><field name="NUM">1</field></shadow></value>
                                  </block>
                                </next>
                              </block>
                            </statement>
                            <next>
                              <block type="plantoid_var_set">
                                <field name="VAR" id="var_x">x</field>
                                <value name="VALUE"><shadow type="plantoid_number"><field name="NUM">0</field></shadow></value>
                                <next>
                                  <block type="plantoid_var_change">
                                    <field name="VAR" id="var_y">y</field>
                                    <value name="DELTA"><shadow type="plantoid_number"><field name="NUM">1</field></shadow></value>
                                  </block>
                                </next>
                              </block>
                            </next>
                          </block>
                        </statement>
                        <next>
                          <block type="plantoid_var_set">
                            <field name="VAR" id="var_y">y</field>
                            <value name="VALUE"><shadow type="plantoid_number"><field name="NUM">0</field></shadow></value>
                            <next>
                              <block type="plantoid_var_change">
                                <field name="VAR" id="var_z">z</field>
                                <value name="DELTA"><shadow type="plantoid_number"><field name="NUM">10</field></shadow></value>
                                <next>
                                  <block type="plantoid_display"></block>
                                </next>
                              </block>
                            </next>
                          </block>
                        </next>
                      </block>
                    </statement>
                  </block>
                </next>
              </block>
            </next>
          </block>
        </next>
      </block>
    </xml>
  `,
  // EXAMPLE 11: Vertical Harmonic Wave ((y / 10) * (z / 1) + z)
  11: `
    <xml>
      <variables>
        <variable id="var_x">x</variable>
        <variable id="var_y">y</variable>
        <variable id="var_z">z</variable>
      </variables>
      <block type="plantoid_var_set" x="40" y="20">
        <field name="VAR" id="var_x">x</field>
        <value name="VALUE"><shadow type="plantoid_number"><field name="NUM">0</field></shadow></value>
        <next>
          <block type="plantoid_var_set">
            <field name="VAR" id="var_y">y</field>
            <value name="VALUE"><shadow type="plantoid_number"><field name="NUM">0</field></shadow></value>
            <next>
              <block type="plantoid_var_set">
                <field name="VAR" id="var_z">z</field>
                <value name="VALUE"><shadow type="plantoid_number"><field name="NUM">0</field></shadow></value>
                <next>
                  <block type="plantoid_forever">
                    <statement name="DO">
                      <block type="plantoid_repeat">
                        <value name="TIMES"><shadow type="plantoid_number"><field name="NUM">28</field></shadow></value>
                        <statement name="DO">
                          <block type="plantoid_repeat">
                            <value name="TIMES"><shadow type="plantoid_number"><field name="NUM">22</field></shadow></value>
                            <statement name="DO">
                              <block type="plantoid_set_pixel_xy">
                                <value name="X"><block type="plantoid_var_get"><field name="VAR" id="var_x">x</field></block></value>
                                <value name="Y"><block type="plantoid_var_get"><field name="VAR" id="var_y">y</field></block></value>
                                <value name="COLOR">
                                  <block type="plantoid_hsl_color">
                                    <value name="HUE">
                                      <block type="plantoid_arithmetic">
                                        <field name="OP">ADD</field>
                                        <value name="A">
                                          <block type="plantoid_arithmetic">
                                            <field name="OP">MULTIPLY</field>
                                            <value name="A">
                                              <block type="plantoid_arithmetic">
                                                <field name="OP">DIVIDE</field>
                                                <value name="A"><block type="plantoid_var_get"><field name="VAR" id="var_y">y</field></block></value>
                                                <value name="B"><shadow type="plantoid_number"><field name="NUM">10</field></shadow></value>
                                              </block>
                                            </value>
                                            <value name="B">
                                              <block type="plantoid_arithmetic">
                                                <field name="OP">DIVIDE</field>
                                                <value name="A"><block type="plantoid_var_get"><field name="VAR" id="var_z">z</field></block></value>
                                                <value name="B"><shadow type="plantoid_number"><field name="NUM">1</field></shadow></value>
                                              </block>
                                            </value>
                                          </block>
                                        </value>
                                        <value name="B"><block type="plantoid_var_get"><field name="VAR" id="var_z">z</field></block></value>
                                      </block>
                                    </value>
                                    <value name="SAT"><shadow type="plantoid_number"><field name="NUM">100</field></shadow></value>
                                    <value name="LIGHT"><shadow type="plantoid_number"><field name="NUM">50</field></shadow></value>
                                  </block>
                                </value>
                                <next>
                                  <block type="plantoid_var_change">
                                    <field name="VAR" id="var_x">x</field>
                                    <value name="DELTA"><shadow type="plantoid_number"><field name="NUM">1</field></shadow></value>
                                  </block>
                                </next>
                              </block>
                            </statement>
                            <next>
                              <block type="plantoid_var_set">
                                <field name="VAR" id="var_x">x</field>
                                <value name="VALUE"><shadow type="plantoid_number"><field name="NUM">0</field></shadow></value>
                                <next>
                                  <block type="plantoid_var_change">
                                    <field name="VAR" id="var_y">y</field>
                                    <value name="DELTA"><shadow type="plantoid_number"><field name="NUM">1</field></shadow></value>
                                  </block>
                                </next>
                              </block>
                            </next>
                          </block>
                        </statement>
                        <next>
                          <block type="plantoid_var_set">
                            <field name="VAR" id="var_y">y</field>
                            <value name="VALUE"><shadow type="plantoid_number"><field name="NUM">0</field></shadow></value>
                            <next>
                              <block type="plantoid_var_change">
                                <field name="VAR" id="var_z">z</field>
                                <value name="DELTA"><shadow type="plantoid_number"><field name="NUM">10</field></shadow></value>
                                <next>
                                  <block type="plantoid_display"></block>
                                </next>
                              </block>
                            </next>
                          </block>
                        </next>
                      </block>
                    </statement>
                  </block>
                </next>
              </block>
            </next>
          </block>
        </next>
      </block>
    </xml>
  `
};

window.CATEGORY_COLORS = CATEGORY_COLORS;
window.registerPlantoidBlocks = registerPlantoidBlocks;
window.generatePlantoidCode = generatePlantoidCode;
window.CATEGORY_FLYOUT_XML = CATEGORY_FLYOUT_XML;
window.EXAMPLE_PRESETS_XML = EXAMPLE_PRESETS_XML;
