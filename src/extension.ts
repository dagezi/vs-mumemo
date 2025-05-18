import * as vscode from 'vscode';
import { createNote } from './commands/index';

export function activate(context: vscode.ExtensionContext) {
    const config = vscode.workspace.getConfiguration('mumemo');
    const memoDirectory = config.get<string>('memoDirectory');

    if (!memoDirectory) {
        vscode.window.showErrorMessage('No directory specified for saving memos.');
        return;
    }

    context.subscriptions.push(
        vscode.commands.registerCommand('mumemo.createNote', createNote),
    );
}

export function deactivate() {}
