import { Link } from "react-router-dom";
import { SHEETS } from "../../data/sheets";
import { useNotPublicDialog } from "../../components/NotPublicDialog";
import "../Homepage/Homepage.css";

export default function PdfsPage() {
    const notPublic = useNotPublicDialog();

    return (
        <div className="page-content">
            <Link to="/home" className="pdfs-back">Back to home</Link>
            <h1 className="home-title">Protocol sheet PDFs</h1>

            <ul className="list">
                {SHEETS.map((s) => (
                    <li key={s.sheetId}>
                        <button type="button" className="list-row" onClick={notPublic.open}>
                            <span>{s.title}</span>
                            <span className="list-meta">PDF</span>
                        </button>
                    </li>
                ))}
            </ul>
            {notPublic.dialog}
        </div>
    );
}