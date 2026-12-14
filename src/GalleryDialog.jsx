import { Button, Dialog, DialogTitle, DialogContent, IconButton } from '@mui/material'
import { ArrowUpRight, X, ZoomIn } from 'lucide-react'

export default function GalleryDialog({ open, onClose, onKeyDown, restoreFocus, project, current, swipe, controls, children }) {
  return <Dialog open={open} onClose={onClose} onKeyDown={onKeyDown}
    slotProps={{ transition: { onExited: restoreFocus } }}
    aria-labelledby={`${project.slug}-detail`} fullWidth maxWidth="md" className="screen-dialog">
    <DialogTitle id={`${project.slug}-detail`}>
      {project.name}
      <IconButton autoFocus color="inherit" aria-label="Close gallery" onClick={onClose}><X /></IconButton>
    </DialogTitle>
    <DialogContent>
      <a className="full-shot" href={current.image} target="_blank" rel="noopener noreferrer"
        aria-label={`Open ${current.title} screenshot at full resolution`} {...swipe}>
        {children}
        <span className="expand"><ZoomIn size={18} /></span>
      </a>
      {controls}
      <p>{project.details}</p>
      <Button href={project.launch ?? project.site} target="_blank" rel="noopener noreferrer" variant="contained"
        endIcon={<ArrowUpRight />}>View live site</Button>
    </DialogContent>
  </Dialog>
}
