document.addEventListener('DOMContentLoaded', function() {
    const contrastButton = document.getElementById('toggle-contrast');
    if (contrastButton) {
        contrastButton.addEventListener('click', function() {
            document.body.classList.toggle('alto-contraste');
        });
    }

    const exportButton = document.getElementById('exportar-csv');
    if (exportButton) {
        exportButton.addEventListener('click', function() {
            const table = document.getElementById('tabela-artigos');
            let csv = [];
            for (let row of table.rows) {
                let cols = Array.from(row.cells).map(cell => cell.innerText);
                csv.push(cols.join(','));
            }
            const blob = new Blob([csv.join('\n')], { type: 'text/csv' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = 'artigos.csv';
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
        });
    }
});
