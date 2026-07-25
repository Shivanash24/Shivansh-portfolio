import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import './TerminalSection.css';

const COMMANDS = {
  help: 'Available commands:\n- about\n- skills\n- projects\n- contact\n- social\n- clear',
  about: 'I am Shivansh Pareek, a Full Stack Developer & Shopify Expert.',
  skills: 'HTML, CSS, JavaScript, React, Node.js, MongoDB, Shopify, Liquid, WordPress',
  projects: 'Projects:\n1. HostVault\n2. Studio Himmat\n3. Wokl\n4. E-commerce Website\n5. Employee Management System',
  contact: 'Email me at: shivanshpareek3@gmail.com',
  social: 'GitHub: Shivanash24\nLinkedIn: in/shivanshpareek',
  clear: ''
};

const TerminalSection = () => {
  const [history, setHistory] = useState([
    { type: 'output', text: 'Welcome to SP OS v2.0.0' },
    { type: 'output', text: 'Type "help" for a list of commands.' }
  ]);
  const [input, setInput] = useState('');
  const endRef = useRef(null);

  const isInitialMount = useRef(true);

  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const handleCommand = (e) => {
    if (e.key === 'Enter') {
      const cmd = input.trim().toLowerCase();
      setInput('');
      
      const newHistory = [...history, { type: 'input', text: input }];
      
      if (cmd === 'clear') {
        setHistory([]);
        return;
      }

      if (COMMANDS[cmd] !== undefined) {
        newHistory.push({ type: 'output', text: COMMANDS[cmd] });
      } else if (cmd !== '') {
        newHistory.push({ type: 'error', text: `Command not found: ${cmd}` });
      }

      setHistory(newHistory);
    }
  };

  return (
    <section id="terminal" className="section terminal-section">
      <div className="container">
        <motion.div 
          className="terminal-wrapper"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="terminal-header">
            <div className="terminal-dots">
              <span className="terminal-dot red"></span>
              <span className="terminal-dot yellow"></span>
              <span className="terminal-dot green"></span>
            </div>
            <div className="terminal-title">guest@shivansh: ~</div>
          </div>
          <div className="terminal-body" onClick={() => document.getElementById('terminal-input').focus()}>
            {history.map((line, idx) => (
              <div key={idx} className={`terminal-line ${line.type}`}>
                {line.type === 'input' && <span className="prompt">guest@shivansh:~$ </span>}
                <span style={{ whiteSpace: 'pre-line' }}>{line.text}</span>
              </div>
            ))}
            <div className="terminal-input-line">
              <span className="prompt">guest@shivansh:~$ </span>
              <input
                id="terminal-input"
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleCommand}
                autoComplete="off"
                spellCheck="false"
              />
              <span className="cursor"></span>
            </div>
            <div ref={endRef} />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TerminalSection;
