/**
 * @file The universal cobol parser
 * @author Samuel Michael Vanie <samuelmichaelvanie@gmail.com>
 * @license MIT
 */

/// <reference types="tree-sitter-cli/dsl" />
// @ts-check

export default grammar({
  name: "cobol",

  rules: {
    // TODO: add the actual grammar rules
    source_file: $ => "hello"
  }
});
