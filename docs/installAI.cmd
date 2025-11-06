# Install tooling

cd \bp\dev\server


npm i -D dependency-cruiser madge typedoc ts-prune typescript ts-morph
npx dependency-cruiser --init

# 1) Dependency graph + smells

npx depcruise --ts-config tsconfig.json --include-only "^src" --output-type dot src > docs/depgraph.dot
npx cd .madge --ts-config tsconfig.json --circular src

# 2) Unused exports (dead surface area)
npx ts-prune

# 3) API docs (typed)
npx typedoc --out docs/api src
