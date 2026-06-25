import LinkedInIcon from '@mui/icons-material/LinkedIn';
import GitHubIcon from '@mui/icons-material/GitHub';
import { NavLink } from 'react-router-dom'


function Header() {
  return (
    <div>
    <header>
        <div className="logo">SAOOD</div>

        <nav>
          <NavLink to="/">Portfolio</NavLink>
          <NavLink to="work">Work</NavLink>
          <NavLink to="about">About</NavLink>
          <NavLink to="contact">Contact</NavLink>
            <a href="https://github.com/S-Saood"
            target="_blank"
            rel="noopener noreferrer"><GitHubIcon/></a>
            
          <a href="https://www.linkedin.com/in/saoodmian/"
          target="_blank"
            rel="noopener noreferrer">
            <LinkedInIcon />
          </a>
        </nav>
      </header>
      </div>
  )
}

export default Header