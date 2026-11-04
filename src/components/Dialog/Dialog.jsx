import { useState } from "react";
import Folder from "../Folder/Folder";
import { projects } from "../../data/projects";
import { experiments } from "../../data/experiments";
import "./Dialog.css";

function Dialog({ dialogs, setDialogs, type, setTransition }) {
	const data = {
		projects,
		experiments,
	};
	const [tooltip, setTooltip] = useState({
		visible: false,
		left: 0,
		top: 0,
		text: "hello i am a test tooltip",
	});
	return (
		<>
			<div className={`screen ${dialogs[type] ? "visible" : ""}`}></div>
			<div
				id="projects"
				className={`wrapper ${dialogs[type] ? "visible" : ""}`}>
				<div className={`dialog ${type}`}>
					<div className="close">
						<h3
							onClick={() =>
								setDialogs({
									projects: false,
									experiments: false,
									compliment: false,
								})
							}>
							x
						</h3>
					</div>
					<div className="folders">
						{data[type].map((work) => (
							<Folder
								key={work.id}
								url={work.url}
								title={work.title}
								description={work.description}
								type={type}
								tooltip={tooltip}
								setTooltip={setTooltip}
								setTransition={setTransition}
								setDialogs={setDialogs}
							/>
						))}
					</div>
				</div>
			</div>
			<div
				className={`tooltip ${tooltip.visible ? "visible" : ""}`}
				style={{
					left: `${tooltip.left}px`,
					top: `${tooltip.top}px`,
				}}>
				<span>{tooltip.text}</span>
			</div>
		</>
	);
}

export default Dialog;
