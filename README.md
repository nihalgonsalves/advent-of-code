```sh
brew install scarvalhojr/tap/aoc-cli
brew install git-crypt
git-crypt init

export ADVENT_OF_CODE_SESSION=""

YEAR=2023
DAY=01
PUZZLE_DIR="./${YEAR}/day_${DAY}"
mkdir -p "${PUZZLE_DIR}"

cp ./solution.ts.sample "${PUZZLE_DIR}/solution.ts"
cp ./solution.test.ts.sample "${PUZZLE_DIR}/solution.test.ts"

# part 1
./aoc download --day "${DAY}" --year "${YEAR}" --input-file "${PUZZLE_DIR}/input.txt" --puzzle "${PUZZLE_DIR}/puzzle.md"
./aoc --day "${DAY}" --year "${YEAR}" submit 1 <answer>

bun test "2023/day_${DAY}"

# part 2
./aoc download --day "${DAY}" --year "${YEAR}" --overwrite --puzzle-only --puzzle "${PUZZLE_DIR}/puzzle.md"
./aoc --day "${DAY}" --year "${YEAR}" submit 2 <answer>

bun test "2023/day_${DAY}"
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
