import { useParams } from "react-router-dom";
import Reel from "../../components/Reel/Reel";
import { projects } from "../../data/projects";
import "./Project.css";
import folder from "../../assets/images/misc/folder-1.png";

function Project() {
	const { slug } = useParams();
	const project = projects.find((work) => work.url === slug);
	return (
		<div id="main">
			<div id="hook">
				<h2 id="title">{project.title.toUpperCase()}</h2>
				<h3 id="description">{project.description}</h3>
				<small id="tools">{project.tools.join(" / ")}</small>
				<small id="date">Built in {project.year}</small>
			</div>
			<div id="gallery">
				{project.gallery.map((item) => (
					<Reel key={item.url} url={item.url} />
				))}
			</div>
			<div id="links">
				{project.links.map((link) => {
					return (
						<div
							className="folder"
							onClick={() =>
								window.open(link.url, "_blank", "noopener, noreferrer")
							}>
							<img src={folder} />
							<small>{link.cta}</small>
						</div>
					);
				})}
			</div>
		</div>
	);
}

export default Project;
