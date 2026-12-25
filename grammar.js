/**
 * @file The universal cobol parser
 * @author Samuel Michael Vanie <samuelmichaelvanie@gmail.com>
 * @license MIT
 */

/// <reference types="tree-sitter-cli/dsl" />
// @ts-check

const keyword = (word) => {
  return new RustRegex(`(?i)${word}`);
}

const FREE_FORMAT_DIRECTIVE_STRING = "SOURCE FREE FORMAT";

export default grammar({
  name: "cobol",

  supertypes: $ => [
    $.division,
  ],

  extras: $ => [
    /\s/,
    $.source_format_directive,
  ],

  word: $ => $.identifier,

  rules: {
    source_file: $ => repeat($.cobol_source_program),
    source_format_directive: $ => new RustRegex(`(?i)>>[ \\t]*${FREE_FORMAT_DIRECTIVE_STRING.replace(/ /g, '[ \\t]+')}`),
    
    division: $ => choice(
      $.identification_division,
      $.environment_division,
      $.data_division,
      $.procedure_division
    ),

    cobol_source_program: $ => seq(
      $.identification_division,
    ),

    identification_division: $ => seq(
      // program_type should probably be here with of course the optional DOT element
    ),

    program_type: $ => seq(
      optional($._IS),
      choice(
        $._RECURSIVE,
        $._INITIAL
      ),
      optional($._PROGRAM)
    ),

    identifier: $ => new RustRegex(`(?u)(?i)[a-z](?:[0-9]*[a-z\-_]*[0-9]*[a-z0-9_]+)?`),

    // strings
    _DOT: $ => ".",
    _IS: $ => keyword("is"),
    _RECURSIVE: $ => keyword("recursive"),
    _INITIAL: $ => keyword("initial"),
    _PROGRAM: $ => keyword("program")
  }
});
