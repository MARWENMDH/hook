import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import MovieList from "./Components/MovieList";
import { useState } from "react";
import NavMovies from "./Components/NavMovie";
import AddMovie from "./Components/AddMovie";
import Filter from "./Components/Filter";

function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [rate, setRate] = useState(0);
  const [movies, setMovies] = useState([
    {
      title: "Dachra",
      description:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.",
      posterURL:
        "https://m.media-amazon.com/images/M/MV5BN2JlYzUwZjMtOGEyZi00NzJkLTgzNjctYjk3NzU0YjQ3YTFlXkEyXkFqcGc@._V1_.jpg",
      rating: 4,
    },
    {
      title: "Fury",
      description:
        "Fury est un film de guerre américain coproduit, écrit et réalisé par David Ayer et sorti en 2014. Ce film de guerre met en scène l'équipage d'un char d'assaut M4A2E8 Sherman de l'armée américaine combattant en Allemagne pendant les dernières semaines de la Seconde Guerre mondiale sur le front de l'Ouest européen. Fury reçoit des critiques globalement positives et est bien accueilli par le public.",
      posterURL:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQy8TACX57fEQ-6cmBpU4zJvR_qDzjUe0ckI2PL3fVurPPgGfdJ",
      rating: 5,
    },
    {
      title: "Tenet",
      description:
        "Tenet est un thriller de science-fiction américano-britannique écrit et réalisé par Christopher Nolan, sorti en 2020. Il met en vedette John David Washington, avec Robert Pattinson, Elizabeth Debicki, Dimple Kapadia, Michael Caine et Kenneth Branagh. L'intrigue suit un agent secret (incarné par John David Washington) qui est contraint de manipuler l'écoulement du temps pour empêcher l'avènement d'une Troisième Guerre mondiale. Christopher Nolan a mis plus de cinq ans à écrire le scénario, après avoir travaillé sur les idées centrales de Tenet pendant plus d'une décennie. La pré-production a commencé fin 2018, le casting en mars 2019, et le tournage principal a duré six mois, au Danemark, en Estonie, en Inde, en Italie, en Norvège, au Royaume-Uni et aux États-Unis, de mai à novembre 2019. Le directeur de la photographie Hoyte van Hoytema a tourné le film aux formats 70 mm et IMAX. Les scènes comprenant de la manipulation du temps ont été filmées à la fois en avant et en arrière plus d'une centaine de véhicules divers ont été utilisés au total.",
      posterURL:
        "https://beam-images.warnermediacdn.com/BEAM_LWM_DELIVERABLES/61979865-270b-460d-b209-915dd7706095/05579befc77304cad710721fd2e09e1b28c88a89.jpg?host=wbd-images.prod-vod.h264.io&partner=beamcom",
      rating: 3,
    },
  ]);

  return (
    <div>
      <NavMovies />
      <Filter rate={rate} searchTerm={searchTerm} setRate={setRate} setSearchTerm={setSearchTerm} />
      <AddMovie movies={movies} setMovies={setMovies} />
      <MovieList rate={rate} searchTerm={searchTerm} movies={movies} />
    </div>
  );
}

export default App;
