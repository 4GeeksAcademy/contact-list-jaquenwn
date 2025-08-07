import { Link, useParams } from "react-router-dom";  // To use link for navigation and useParams to get URL parameters

export const Footer = () => (
	<div className="border d-flex mt-auto py-3 text-center">
		<div className="col-3 ">
			<img src="https://images.all-free-download.com/images/thumbjpg/orange_crush_514795.jpg" className="w-50 rounded-circle" />
		</div>
		<div className="col-7 text-start">
			<h4>Mike Anamendolla</h4>
			<p className="text-muted fs-5 text-bold"> <i className="fa-solid fa-location-dot"></i> Mike Anamendolla</p>
			<p className="text-muted"> <i className="fa-solid fa-phone mx-2"></i> Mike Anamendolla</p>
			<p className="text-muted"> <i className="fa-solid fa-envelope mx-2"></i> Mike Anamendolla</p>
		</div>
		<div>
			<Link to="/demo">
				<button type="button" className="btn btn-light"> <i className="fa-solid fa-pencil"></i></button>
			</Link>
			<button type="button" className="btn btn-light"> <i className="fa-solid fa-trash-can"></i></button>
		</div>
	</div>
);