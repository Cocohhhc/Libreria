export const MangaInfo = ({ manga }) => {
    return (
        <div className="manga-info">
            <h3>{manga.title}</h3>
            <p>{manga.synopsis}</p>
        </div>
    );
};