import XLSX from 'xlsx';
import { saveAs, encodeBase64 } from '@progress/kendo-file-saver';

class Excel {
    excelDownload(gridHeader, gridData, fileName){ // HEADER, DATA, 다운로드할 파일명
        var XLSX = require("xlsx");
        const header = [];
        gridHeader.filter(x=> x.cellType !== 'button' && x.cellType !== 'modify').map(x => {
            header.push({
                field:x.field,
                name:x.title
            })
        });

        const excelData = [];
        gridData.map(x => {
            const excelRow = {};
            header.map(y => {
                excelRow[y.name] = x[y.field]
            });
            excelData.push(excelRow);
        })
        
        const sheet = XLSX.utils.json_to_sheet(excelData);

        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, sheet);

        const excelBuffer = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });
        const excelBlob = new Blob([excelBuffer], { type: 'application/octet-stream' });
        saveAs(excelBlob, fileName.concat('.xlsx'));
    }
    excelUpload(gridHeader, startRow, e) {
        return new Promise((resolve, reject) => {
            var XLSX = require("xlsx");
            const file = e.target.files[0];
            const reader = new FileReader();
            reader.onload = (e) => {
                try {
                    const data = e.target.result;
                    const workbook = XLSX.read(data, {type: 'binary', cellDates: true, dateNF: 'yyyy-mm-dd' });
                    const sheetName = workbook.SheetNames[0];
                    const worksheet = workbook.Sheets[sheetName];
                    const json = XLSX.utils.sheet_to_json(worksheet, {range: startRow, defval:null, raw: false});
                    const excelData = [];
                    
                    json.map((row,idx) => {
                        let gridRow = {};
                        gridHeader.filter(x=> x.cellType !== 'button' && x.cellType !== 'modify').map((x, rowIdx) => {
                            if(gridRow[x.field] === row[x.field]) {
                                gridRow[x.field] = row[x.title];
                            }
                        })
                        excelData.push(gridRow);
                    });

                    resolve(excelData);
                } catch (err) {
                    reject(err);
                }

                reader.onerror = (error) => {
                    reject(error);
                };
            }
            reader.readAsBinaryString(file);
        });
    }
}

export default new Excel();

