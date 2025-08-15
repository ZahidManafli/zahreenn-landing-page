import { Link } from "react-router-dom";

function Banner({ content, link, desc }) {
  return (
    <section className="banner_area">
      <div className="banner_inner flex items-center">
        <div
          className="overlay bg-cyan-600"
        ></div>
        <div className="w-80 m-auto">
          <div className="banner_content text-left">
            <div className="page_link">
              <Link to="/">Ana səhifə</Link>
              <Link to={`/${link}`}>{content}</Link>
            </div>
            <h2>{desc}</h2>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Banner;