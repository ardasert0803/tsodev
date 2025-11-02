export class Logger {
  private logHistory: string[] = [];
  log(message: string) {
    const row = `[${new Date().toISOString()}] ${message}`;
    this.logHistory.push(row);
    console.log(row);
  }
  getLogs(): readonly string[] {
    return this.logHistory.slice();
  }
}
const L = new Logger();
L.log('Hello');
console.log('Soru3:', L.getLogs());