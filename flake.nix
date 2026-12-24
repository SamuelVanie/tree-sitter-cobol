{
  description = "tree-sitter-cobol environment";

  inputs = {
    nixpkgs.url = "github:NixOS/nixpkgs/nixos-unstable";
    flake-utils.url = "github:numtide/flake-utils";
  };

  outputs = { self, nixpkgs, flake-utils }:
    flake-utils.lib.eachDefaultSystem (system:
      let
        pkgs = import nixpkgs {
          inherit system;
        };
      in
        {
          devShell = pkgs.mkShell {
            buildInputs = with pkgs; [ tree-sitter python3 nodejs git gnucobol ];
            shellHook = ''
            echo "Welcome dear, you've entered the greatest place of the world, you're not a clanker"
            '';
          };
        });
}
