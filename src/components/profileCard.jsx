export default function ProfileCard({ photo, role = 'Developer', bio = '' }) {
  return (
    <aside className="profile" aria-label="Profile">
      <img src={photo || ''} alt="profile" width={90} height={100} />

      <h3>{role}</h3>
      <p style={{marginTop:8}}>{bio}</p>
      <div style={{marginTop:12,fontSize:13,color:'var(--muted)'}}>Based in — your city</div>
    </aside>
  );
}
 