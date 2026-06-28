import VideoCard from './VideoCard';
import goalClarityImg from '../assets/goal-clarity.jpg';
import sikkimVlogImg from '../assets/sikkim-vlog.jpg';
import importExportImg from '../assets/import-export.jpg';
import instaReelImg from '../assets/insta-reel.png';
const dummyVideos = [
  {
    id: 1,
    title: 'Goal Clarity for Youth',
    category: 'Educational',
    thumbnail: goalClarityImg,
    url: 'https://youtu.be/uOYy6wBsH5g?si=Pc5CWs36ayyC0Ow5'
  },
  {
    id: 2,
    title: 'Import Export Masterclass',
    category: 'Educational',
    thumbnail: importExportImg,
    url: 'https://www.youtube.com/watch?si=bugpgURemjUrjyCO&v=64x-5TorAv4&feature=youtu.be'
  },
  {
    id: 3,
    title: 'Sikkim Mini Vlog',
    category: 'Vlog & Storytelling',
    thumbnail: sikkimVlogImg,
    url: 'https://www.youtube.com/watch?v=FjWQaa6XK2Q'
  },
  {
    id: 4,
    title: 'Instagram Reels & Vertical Content',
    category: 'Social Media',
    thumbnail: instaReelImg,
    url: 'https://www.instagram.com/reel/DOQtwDbDTDE/?igsh=MW1rc3pkMng0ZThmcA%3D%3D'
  }
];

const PortfolioGrid = ({ limit = null }) => {
  const displayVideos = limit ? dummyVideos.slice(0, limit) : dummyVideos;

  return (
    <div id="portfolio" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
      {displayVideos.map((video, index) => (
        <VideoCard key={video.id} video={video} index={index} />
      ))}
    </div>
  );
};

export default PortfolioGrid;
