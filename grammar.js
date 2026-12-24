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

export default grammar({
  name: "cobol",

  supertypes: $ => [
    $.division,
  ],

  word: $ => $.identifier,

  rules: {
    source_file: $ => repeat($.cobol_source_program),
    
    division: $ => choice(
      $.identification_division,
      $.environment_division,
      $.data_division,
      $.procedure_division
    ),

    cobol_source_program: $ => seq(),


    identifier: $ => new RustRegex(`(?u)(?i)[a-z](?:[0-9]*[a-z\-_]*[0-9]*[a-z0-9_]+)?`),
  }
});
