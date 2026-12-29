import type { ReactNode } from 'react';
import { Modal } from './Modal';

const Code = ({ children }: { children: ReactNode }) => (
  <code className="rounded-md bg-mist px-1.5 py-0.5 font-mono text-[0.85em] text-ink">{children}</code>
);

export function QuickstartModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Quickstart" subtitle="Get your bot ready to run 24/7.">
      <div className="space-y-6">
        <div>
          <h3 className="text-lg font-semibold">1. Add your entry file and dependencies</h3>
          <p className="mt-1 text-mute">
            Put a <Code>package.json</Code> (Node.js), <Code>requirements.txt</Code> (Python) or
            compiled <Code>.jar</Code> (Java) in your project root. Upload it with the web file
            manager or SFTP.
          </p>
        </div>
        <div>
          <h3 className="text-lg font-semibold">2. Set your environment variables</h3>
          <p className="mt-1 text-mute">
            Never commit your bot token to Git. Keep <Code>DISCORD_TOKEN</Code> in your
            container’s <Code>.env</Code> file.
          </p>
        </div>
        <div>
          <h3 className="text-lg font-semibold">Example start script for Node.js</h3>
          <pre className="mt-2 overflow-x-auto rounded-2xl bg-night p-4 font-mono text-sm text-white">
            {'"scripts": { "start": "node dist/index.js" }'}
          </pre>
        </div>
      </div>
    </Modal>
  );
}
