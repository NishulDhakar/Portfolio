export type MovieStatus = "watched" | "to-watch";

export interface Movie {
    title: string;
    year: number;
    director: string;
    // Flip to "watched" once you've seen it.
    status: MovieStatus;
}

export const movies: Movie[] = [
    { title: "Whiplash", year: 2014, director: "Damien Chazelle", status: "to-watch" },
    { title: "Gattaca", year: 1997, director: "Andrew Niccol", status: "to-watch" },
    { title: "The Founder", year: 2016, director: "John Lee Hancock", status: "to-watch" },
    { title: "Rush", year: 2013, director: "Ron Howard", status: "to-watch" },
    { title: "Ford v Ferrari", year: 2019, director: "James Mangold", status: "to-watch" },
    { title: "The Wrestler", year: 2008, director: "Darren Aronofsky", status: "to-watch" },
    { title: "Million Dollar Baby", year: 2004, director: "Clint Eastwood", status: "to-watch" },
    { title: "There Will Be Blood", year: 2007, director: "Paul Thomas Anderson", status: "to-watch" },
    { title: "Nightcrawler", year: 2014, director: "Dan Gilroy", status: "to-watch" },
    { title: "The Prestige", year: 2006, director: "Christopher Nolan", status: "to-watch" },
    { title: "Coach Carter", year: 2005, director: "Thomas Carter", status: "to-watch" },
    { title: "Rocky", year: 1976, director: "John G. Avildsen", status: "to-watch" },
    { title: "A Most Violent Year", year: 2014, director: "J. C. Chandor", status: "to-watch" },
    { title: "The Imitation Game", year: 2014, director: "Morten Tyldum", status: "to-watch" },
    { title: "Free Solo", year: 2018, director: "Elizabeth Chai Vasarhelyi & Jimmy Chin", status: "to-watch" },
    { title: "Bleed for This", year: 2016, director: "Ben Younger", status: "to-watch" },
];
