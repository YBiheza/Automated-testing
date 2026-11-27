#### Tools description

##### ES Modules
Allows writing code in separate files and use 'import/export'. Also using strict mode by default

Add to `package.json`:
```json
"type": "module"
```

##### Babel
Transpiler, which "translates" code for a language, which is understandable for the environment.

```powershell    
    npm install --save-dev @babel/core @babel/register @babel/preset-env
```
##### ESLint
Tool for code analysis. It helps to find any syntax mistakes in code and it can fix some problems as tabs, extra spaces etc.

```powershell    
    npm install --save-dev eslint @eslint/js globals
```
##### Code Coverage
Shows the percentage of the code which is covered by tests. It checks how many lines, functions, if-else branches etc. were executed during test process

```powershell    
    npm install --save-dev c8
```
###### Results
30 passing (72ms)
```text
-------------|---------|----------|---------|---------|-------------------
File         | % Stmts | % Branch | % Funcs | % Lines | Uncovered Line #s 
-------------|---------|----------|---------|---------|-------------------
All files    |     100 |      100 |     100 |     100 |                   
 function.js |     100 |      100 |     100 |     100 |                   
-------------|---------|----------|---------|---------|-------------------
```

##### Husky pre-commit hook
It allows to set git-hooks (e.g. pre-commit hook) for example to forbid the commit if there are some mistakes in tests and eslint mistakes 
due to the phrase `npm run lint && npm run test`

```powershell
    npm install --save-dev husky
    npx husky init
```

##### GitLab CI/CD -> **GitHub Actions** 
To start the checking process not only locally but also on the server after every push/pull_request. Analogue of the CI/CD. Also allows the team see all check (green/red)  `'.github/workflows/ci.yml'`

##### Instructions
- create a folder on your PC
- execute git clone https://github.com/YBiheza/Automated-testing.git inside created folder
- execute git checkout task2
- execute npm ci
- execute npm run lint
- execute npm run test
- execute npm run coverage
- execute npm run coverage:check
______________________________________________________________________________
#### The project name and purpose
### Files-Checker:
##### The function for checking loaded attached files

#### Function description
The function is checking attached file (like CV on career sites). The logic is that the button on the website opens the window of file explorer, where the user can choose **1 or 2 files**. It is available to choose in explorer more than 2 files, but the function returns false in this case and ask to choose files again. The field on the website is obligatory, so it is **obligatory to add at least 1 file**.

#### Business requirements:
- format: pdf (PDF), doc, docx, png (PNG);
- size: available less than 7 mb (7mb is not available) and file more then 2KB  (2KB is available)
- user can not attach more than 2 files (2 is available)
- user can not attach 0 files, the field is obligatory

#### Input, output of the function
- Input: the array of the files which user has selected
- Output: object with 2 fields:
    - isValid: true if all the requirements completed, and false in all other cases;
    - error: description of the error (string).

#### Description of the test scenarios, identifying positive, negative, and boundary tests
###### Smoke tests:
1. Extension tests:
    - positive test for pdf extension,
    - positive test for png extension,
    - positive test for PDF extension,
    - positive test for PNG extension,
    - positive test for doc extension,
    - positive test for docx extension,
2. Amount of loaded files
    - positive test for less than 2 files (1 loaded file e.g.),
    - positive test for more than 0 file (1 loaded file e.g.),
3. File Size Tests
    - positive test for file smaller that 7 MB,
    - positive test for file bigger or equal 2 KB,

###### Negative tests
1. Extension test:
    - negative test if the file is not pdf(PDF)/png(PNG)/doc/docx,
2. Amount of loaded files:
    - negative test if there are no loaded files (input is empty),
    - negative test if there are more than 2 files,
3. File Size Tests
    - negative test if the file is bigger than 7 MB,
    - negative test if the file is empty (0 bytes),
    - negative test if the file size less than 2 KB,

##### Tests for pair of files 
- negative test if the first file has invalid extension, and second file's extension is valid,
- negative test if first file has valid size, and second file is bigger than 7 MB (invalid),

###### Boundary values
1. Amount of loaded files:
    - positive test if exactly 2 files were loaded,
2. File Size Tests
    - negative test if the file size exactly 7 MB,
    - negative test if the file size exactly 7.0001 MB,
    - positive test if the file size exactly 2 KB,
    - positive test if the file size exactly 2.0001 KB,
    - negative test if the file size exactly 1.9999 KB.

###### Input error tests 
- negative test if input is undefined
- negative test if input is null
- negative test if input is parsed wrong (as a string e.g.)

##### File dataparsing tests
- negative test if the filename is not a string
- negative test if the filesize is not a number
- negative test if the file was not parsed as an object

#### Instructions (old version)
- create a folder on your PC
- execute git clone https://github.com/YBiheza/Automated-testing.git inside created folder
- execute git checkout task1
- execute npm run test





