# advent-of-code

```sh
mise trust && mise install && pnpm install
fnox set -p keychain ADVENT_OF_CODE_SESSION

brew install git-crypt
git-crypt init
```

git-crypt bootstrap:

```sh
# save in a password manager, then delete
git-crypt export-key ~/git-crypt-aoc.key
git-crypt unlock /path/to/git-crypt-aoc.key

base64 -i ~/git-crypt-aoc.key | gh secret set GIT_CRYPT_KEY
base64 -i ~/git-crypt-aoc.key | gh secret set GIT_CRYPT_KEY --app dependabot

rm ~/git-crypt-aoc.key
```

## Usage

Day and year default to today's puzzle (US Eastern time) during December.

```sh
mise run aoc new                  # or: new 3 -y 2025 — scaffold + download puzzle.md & input.txt

node --run test -- 2026/day_01

mise run aoc submit 1 <answer>    # on success, puzzle.md is refreshed with part 2
mise run aoc submit 2 <answer>

mise run aoc download             # re-fetch puzzle.md + input.txt
```
