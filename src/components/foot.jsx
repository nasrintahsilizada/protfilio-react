

export default function Foot() {
  return (
    <footer className="footer" id="contact">
      <div className="socials">
        <a href="https://github.com/nasrintahsilizada" target="_blank" rel="noreferrer">GitHub</a> ·

        <a href="https://linkedin.com/in/yourprofile" target="_blank" rel="noreferrer">LinkedIn</a> ·
        <a href="https://twitter.com/yourhandle" target="_blank" rel="noreferrer">X</a>
      </div>

      <div style={{marginTop:8,color:'var(--muted)'}}>
        © {new Date().getFullYear()} Nasrin THZ
      </div>
    </footer>
  );
}
