import MindIdNavbar from '../../components/mindid/Navbar';
import MindIdHero from '../../components/mindid/Hero';
import MindIdProfile from '../../components/mindid/Profile';
import MindIdCommodities from '../../components/mindid/Commodities';
import MindIdCommitment from '../../components/mindid/Commitment';
import MindIdReports from '../../components/mindid/Reports';
import MindIdNews from '../../components/mindid/News';
import MindIdMembers from '../../components/mindid/Members';
import MindIdJoinUs from '../../components/mindid/JoinUs';
import MindIdFooter from '../../components/mindid/Footer';

export default function MindIdPage() {
  return (
    <main>
      <MindIdNavbar />
      <MindIdHero />
      <MindIdProfile />
      <MindIdCommodities />
      <MindIdCommitment />
      <MindIdReports />
      <MindIdNews />
      <MindIdMembers />
      <MindIdJoinUs />
      <MindIdFooter />
    </main>
  );
}