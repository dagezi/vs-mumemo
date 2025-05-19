import vscode from 'vscode';

function pad(num: number, digits: number = 2): string {
    return ("0".repeat(digits) + num).slice(-digits);
}

export async function createNote() {
    const config = vscode.workspace.getConfiguration('mumemo');
    const baseDirectory = config.get<string>('memoDirectory');

    const now = new Date();
    const subDirectory = `${now.getFullYear()}/${pad(now.getMonth() + 1)}`
    const noteName = `${pad(now.getDate())}-${pad(now.getHours())}${pad(now.getMinutes())}${pad(now.getSeconds())}`;

    const filePath = `${baseDirectory}/${subDirectory}/${noteName}.md`;
    const uri = vscode.Uri.file(filePath);

    await vscode.workspace.fs.writeFile(uri, new Uint8Array());
    const doc = await vscode.workspace.openTextDocument(uri);
    await vscode.window.showTextDocument(doc, { preview: false });
}
