import { Menu, MenuItem } from '@mui/material'
import { resume } from './content'

export default function MobileMenu({ anchor, links, close }) {
  return <Menu disableScrollLock open={Boolean(anchor)} anchorEl={anchor} onClose={close}>
    {links.map(([label, url]) => <MenuItem key={url} component="a" href={url} onClick={close}>{label}</MenuItem>)}
    <MenuItem component="a" href={resume} download onClick={close}>Download résumé</MenuItem>
  </Menu>
}
