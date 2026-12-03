export const projectBackup = {
  save: (data: any) => {
    try { localStorage.setItem('ruqaiya-backup', JSON.stringify(data)) } catch(e) {}
  },
  load: () => {
    try { return JSON.parse(localStorage.getItem('ruqaiya-backup') || 'null') } catch(e) { return null }
  }
};
export default projectBackup;
