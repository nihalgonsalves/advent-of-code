```sh
brew install scarvalhojr/tap/aoc-cli
brew install git-crypt
git-crypt init

export ADVENT_OF_CODE_SESSION=""

./generate.sh 01 2023

./download.sh 01 2023
./aoc --day "${DAY}" --year "${YEAR}" submit 1 <answer>

./download.sh 01 2023
./aoc --day "${DAY}" --year "${YEAR}" submit 2 <answer>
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
