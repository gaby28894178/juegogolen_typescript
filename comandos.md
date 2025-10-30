npm init -y
npm i -D typescript @types/node ts-node-dev rimraf


npx tsc --init --target ES2020 --module ESNext --esModuleInterop --outDir dist --rootDir src