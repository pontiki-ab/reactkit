// FakeXhr stands in for XMLHttpRequest. It answers with the status and body of the test, after one
// progress event. Stub it with vi.stubGlobal('XMLHttpRequest', FakeXhr). setupDom resets it after
// each test.
export class FakeXhr {
  static last: FakeXhr;
  static all: FakeXhr[] = [];
  static status = 200;
  static body = '';
  // hold keeps the request open, so a test can report progress with progress() before it ends.
  static hold = false;
  method = '';
  url = '';
  withCredentials = false;
  headers: Record<string, string> = {};
  sent: unknown;
  status = 0;
  responseText = '';
  upload: {
    onprogress?: (e: { lengthComputable: boolean; loaded: number; total: number }) => void;
  } = {};
  onload?: () => void;
  onerror?: () => void;

  static reset() {
    FakeXhr.all = [];
    FakeXhr.status = 200;
    FakeXhr.body = '';
    FakeXhr.hold = false;
  }

  constructor() {
    FakeXhr.last = this;
    FakeXhr.all.push(this);
  }
  open(method: string, url: string) {
    this.method = method;
    this.url = url;
  }
  setRequestHeader(name: string, value: string) {
    this.headers[name] = value;
  }
  send(body: unknown) {
    this.sent = body;
    if (FakeXhr.hold) return;
    this.progress(5, 10);
    this.status = FakeXhr.status;
    this.responseText = FakeXhr.body;
    this.onload?.();
  }
  progress(loaded: number, total: number) {
    this.upload.onprogress?.({ lengthComputable: true, loaded, total });
  }
}
