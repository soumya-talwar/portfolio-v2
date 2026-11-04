import usePageTransition from "../../hooks/usePageTransition";
import "./Slide.css";

function Slide({ index, title, year, url, slideRefs, setTransition }) {
	const pageTransition = usePageTransition(setTransition);
	return (
		<div
			className="snap"
			data-index={index}
			ref={(slide) => (slideRefs.current[index] = slide)}>
			<h1
				className="url"
				onClick={() => {
					pageTransition(`projects/${url}`);
				}}>
				{title.toUpperCase()}
			</h1>
			<h1>[ {year} ]</h1>
		</div>
	);
}

export default Slide;
