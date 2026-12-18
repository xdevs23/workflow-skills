{
  description = "Tools of the workflow-skills plugin";
  inputs.nixpkgs.url = "github:NixOS/nixpkgs/nixos-unstable";
  outputs = { nixpkgs, ... }:
    let systems = [ "x86_64-linux" "aarch64-linux" "aarch64-darwin" ];
    in {
      apps = nixpkgs.lib.genAttrs systems (system:
        let
          pkgs = nixpkgs.legacyPackages.${system};
          resvg = "${pkgs.resvg}/bin/resvg";
          fonts = "${pkgs.mona-sans}/share/fonts/truetype";
          app = name: runtimeInputs: text: description: {
            type = "app";
            program = "${pkgs.writeShellApplication { inherit name runtimeInputs text; }}/bin/${name}";
            meta.description = description;
          };
        in {
          # pr-lines with git, resvg and the Mona Sans fonts it draws with. Flags given to the
          # app come after these, so a --resvg or --fonts of the caller wins.
          pr-lines = app "pr-lines" [ pkgs.git ] ''
            exec ${pkgs.python3}/bin/python3 ${./tools}/pr-lines.py --resvg ${resvg} --fonts ${fonts} "$@"
          '' "Draw the diff lines between two commits by kind of file";
          # Runs the type check and the lint on the hooks module and its type declarations, and
          # the type check on the Pi extension and on `tools/check-pi.ts`. Checks the agent list in
          # the Claude Code manifest, the banned wording in Markdown and the Pi package with
          # `tools/check-pi.ts`.
          check = app "check" [ pkgs.bun pkgs.nodejs pkgs.gnugrep pkgs.jq pkgs.diffutils pkgs.coreutils pkgs.git ] ''
            if [ ! -d .claude-plugin/types ]; then
              echo "The declarations of the mod API are missing in .claude-plugin/types/." >&2
              echo "An interactive session started with --plugin-dir . writes them." >&2
              exit 1
            fi
            bun install --frozen-lockfile --silent
            logs=$(mktemp -d)
            trap 'rm -r "$logs"' EXIT
            # The type-aware lint keeps no cache: a cached file misses errors caused by other files.
            node_modules/.bin/tsc -p . --incremental \
              --tsBuildInfoFile node_modules/.cache/tsc/tsbuildinfo > "$logs/tsc" 2>&1 &
            tsc=$!
            node_modules/.bin/eslint --max-warnings 0 hooks types > "$logs/eslint" 2>&1 &
            eslint=$!
            node_modules/.bin/tsc -p pi > "$logs/tsc-pi" 2>&1 &
            tsc_pi=$!
            node_modules/.bin/tsc -p tools > "$logs/tsc-tools" 2>&1 &
            tsc_tools=$!
            failed=0
            # -z reads each file as one record, so a phrase broken across lines is found too.
            status=0
            grep -r -l -z -i -P "\buser['’]s\b|\bof\s+user\b(?!-)" --include='*.md' \
              skills agents claude-code pi README.md > "$logs/user-words" || status=$?
            if [ "$status" -eq 0 ]; then
              cat "$logs/user-words"
              echo "The files above write \"user's\" or \"of user\". Write \"user words\"." >&2
              failed=1
            elif [ "$status" -ne 1 ]; then
              echo "The search for banned wording failed with status $status." >&2
              failed=1
            fi
            # The agents key of a Claude Code manifest replaces its scan of agents/.
            if ! diff <(jq -r '.agents[]' .claude-plugin/plugin.json | sort) \
              <(printf './%s\n' claude-code/agents/*.md | sort); then
              echo "The agents in .claude-plugin/plugin.json differ from the agent files." >&2
              failed=1
            fi
            if ! bun tools/check-pi.ts; then
              failed=1
            fi
            wait "$tsc" || failed=1
            cat "$logs/tsc"
            wait "$eslint" || failed=1
            cat "$logs/eslint"
            wait "$tsc_pi" || failed=1
            cat "$logs/tsc-pi"
            wait "$tsc_tools" || failed=1
            cat "$logs/tsc-tools"
            exit "$failed"
          '' "Run the type check and the lint on the hooks module, the type check on the Pi extension and on `tools/check-pi.ts`, and the manifest, wording and Pi package checks";
        });
    };
}
