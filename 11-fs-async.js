const { readFile, writeFile } = require('fs'); // destructuring

/* callback
console.log('start');
readFile('./content/first.txt', 'utf8', (error, result) => {
    if (error) {
        console.log(error);
        return;
    }

    const first = result;
    readFile('./content/second.txt', 'utf8', (error, result) => {
        if (error) {
            console.log(error);
            return;
        }

        const second = result;
        writeFile(
            './content/result-sync.txt',
            `NOT SYNC Here is the result : ${first}, ${second}`,
            (error, result) => {
                if (error) {
                    console.log(error);
                    return;
                }
                console.log('done with the task');
            }
        );
    });
});
console.log('starting next task');
*/

/* promises
console.log('start');

const firstFile = new Promise((resolve, reject) => {
    readFile('./content/first.txt', 'utf8', (error, result) => {
        if (error) {
            reject(error);
            return;
        }

        resolve(result);
    });
});

const secondFile = new Promise((resolve, reject) => {
    readFile('./content/second.txt', 'utf8', (error, result) => {
        if (error) {
            reject(error);
            return;
        }

        resolve(result);
    });
});

Promise.all([
    firstFile,
    secondFile
]).then(result => {
    writeFile(
        './content/result-sync.txt',
        `NOOOOT SYNC Here is the result : ${result[0]}, ${result[1]}`, 
        { flag: 'a' },
        (error, result) => {
            if (error) {
                console.log(error);
                return;
            }
            console.log('Promise: done with the task');
        }
    );
}).catch(error => {
    console.log(error);
});
console.log('end');
*/

/*async await*/
concatTextFiles('./content/first.txt', './content/second.txt');
async function concatTextFiles(...filePaths) {
    let promises = [];
    console.log('start');

    filePaths.forEach(filePath => {
        promises.push(new Promise ((resolve, reject) => {
            readFile(filePath, 'utf8', (error, result) => {
                if (error) {
                    reject(error);
                    return;
                }

                resolve(result);
            });
        }));
    });

    let isError = false;
    const result = await Promise.all(promises).catch(error => {
        console.log(error);
        isError = true;
    });

    /* alternative way if no loop 
        const firstText = new Promise((resolve, reject) => {
            readFile('./content/first.txt', 'utf8', (error, result) => {
                if (error) {
                    reject(error);
                    return;
                }
                
                resolve(result);
            });
        });

        console.log(await firstText);
    */

    if (isError) return;

    writeFile(
        './content/result-sync.txt',
        `NOOOOT SYNC Here is the result : ${result[0]}, ${result[1]}`, 
        // { flag: 'a' },
        (error, result) => {
            if (error) {
                console.log(error);
                return;
            }
            console.log('Promise: done with the task');
        }
    );
    console.log('end');
}