(() => {
    const Filters = (props) => {
        const updateAgeRange = (clickEvent) => {
            props.updateFormState({
                ageRange: clickEvent.target.value,
            });
        }
        const updateMusicAge = (clickEvent) => {
            props.updateFormState({
                interestInMusicAge: clickEvent.target.value,
            });
        }
        const updateGender = (clickEvent) => {
            props.updateFormState({
                gender: clickEvent.target.value,
            });
        }
        const updateFavoriteGenre = (clickEvent) => {
            props.updateFormState({
                favoriteGenre: clickEvent.target.value,
            });
        }
        const updateNickleBack = (clickEvent) => {
            props.updateFormState({
                favoriteArtist: clickEvent.target.value,
            });
        }

        return (
            <React.Fragment>
                <div className='container'>
                    <div className='row'>
                        <div className='col-md-1'></div>
                        <div className='col-md-2 filter'>
                            <b>Age Range</b>
                            <br></br>
                            <select
                                onChange={updateAgeRange}
                                value={props.ageRange}
                            >
                                <option value=''></option>
                                <option value='16-20'>16-20</option>
                                <option value='21-30'>21-30</option>
                            </select>
                        </div>
                        <div className='col-md-2 filter'>
                            <b>Interest in Music</b>
                            <br></br>
                            <select
                                onChange={updateMusicAge}
                                value={props.interestInMusicAge}
                            >
                                <option value=''></option>
                                <option value='Ages 0-5'>0-5</option>
                                <option value='6-10'>6-10</option>
                                <option value='11-15'>11-15</option>
                                <option value='16-18'>16-18</option>
                                <option value='19-25'>19-25</option>
                            </select>
                        </div>
                        <div className='col-md-2 filter'>
                            <b>Gender</b>
                            <br />
                            <select
                                onChange={updateGender}
                                value={props.gender}
                            >
                                <option value=''></option>
                                <option value='Male'>Male</option>
                                <option value='Female'>Female</option>
                                <option value='LGBTQ+'>LGBTQ+</option>
                            </select>
                        </div>
                        <div className='col-md-2 filter'>
                            <b>Favorite Genre</b>
                            <br />
                            <select
                                onChange={updateFavoriteGenre}
                                value={props.favoriteGenre}
                            >
                                <option value=''></option>
                                <option value='Pop'>Pop</option>
                                <option value='Rock'>Rock</option>
                                <option value='Indie'>Indie</option>
                                <option value='Jazz'>Jazz</option>
                                <option value='Alt'>Alt</option>
                                <option value='Metal'>Metal</option>
                                <option value='Folk'>Folk</option>
                                <option value='Other'>Other</option>
                            </select>
                        </div>
                        <div className='col-md-2 filter'>
                            <b>Surprise</b>
                            <br />
                            <select
                                onChange={updateNickleBack}
                                value={props.favoriteArtist}
                            >
                                <option value=''></option>
                                <option value='Nickleback'>Nickleback</option>
                            </select>
                        </div>
                        <div className='col-md-1'></div>
                    </div>
                </div>
            </React.Fragment>
        );
    }

    const DataTable = (props) => {
        return (
            <div className="container">
                <div className="row">
                    <div className="col-md-2"></div>
                    <div id="treytable" className="col-md-8 table-responsive">
                        <table className="table text-center table-striped">
                            <thead>
                                <tr>
                                    <th>Favorite Genre</th>
                                    <th>Favorite Artist</th>
                                    <th>Favorite Song</th>
                                    <th>Musical Training/Background</th>
                                    <th>Interest in Music Age</th>
                                    <th>Age Range</th>
                                    <th>Gender</th>
                                    <th>Profession/Schooling</th>
                                </tr>
                            </thead>
                            <tbody>
                                {props.dataToDisplay.map((row, i) => {
                                    return (
                                        <tr key={i}>
                                            <td>{row.favoriteGenre}</td>
                                            <td>{row.favoriteArtist}</td>
                                            <td>{row.favoriteSong}</td>
                                            <td>{row.musicalTrainingBackground}</td>
                                            <td>{row.interestInMusicAge}</td>
                                            <td>{row.ageRange}</td>
                                            <td>{row.gender}</td>
                                            <td>{row.professionSchooling}</td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                    <div className="col-md-2"></div>
                </div>
            </div>
        );
    }

    class ReactDataTable extends React.Component {
        constructor(props) {
            super(props);
            this.originalData = props.originalData;
            this.state = {
                favoriteGenre: '',
                favoriteArtist: '',
                favoriteSong: '',
                musicalTrainingBackground: '',
                interestInMusicAge: '',
                ageRange: '',
                gender: '',
                professionSchooling: '',
            };

            this.updateFormState = this.updateFormState.bind(this);
        }

        updateFormState(specification) {
            this.setState(specification);
        }

        renderHeader() {
            const { ageRange, interestInMusicAge, gender } = this.state;
            const appliedFilters = [];
            if (ageRange) {
                appliedFilters.push(`Age Range: ${ageRange}`);
            }
            if (interestInMusicAge) {
                appliedFilters.push(`Interest in Music Age: ${interestInMusicAge}`);
            }
            if (gender) {
                appliedFilters.push(`Gender: ${gender}`);
            }

            const filterMessage = appliedFilters.length > 0
                ? `You are currently filtering through ${appliedFilters.join(', and ')}.`
                : 'You are currently not filtering.';

            return <h1>{filterMessage}</h1>;
        }

        render() {
            let filteredData = this.originalData;
            if (this.state.ageRange !== '') {
                filteredData = filteredData.filter((row) => row.ageRange === this.state.ageRange);
            }
            if (this.state.interestInMusicAge !== '') {
                filteredData = filteredData.filter((row) => row.interestInMusicAge === this.state.interestInMusicAge);
            }
            const maleTerms = ['male', 'man', 'm', 'boy'];
            const femaleTerms = ['female', 'woman', 'girl', 'girl (probably)', 'cis woman', 'bio female'];

            if (this.state.gender !== '') {
                if (this.state.gender === 'Male') {
                    filteredData = filteredData.filter(
                        (row) => maleTerms.includes(row.gender.toLowerCase())
                    );
                } else if (this.state.gender === 'Female') {
                    filteredData = filteredData.filter(
                        (row) => femaleTerms.includes(row.gender.toLowerCase())
                    );
                } else {
                    filteredData = filteredData.filter(
                        (row) =>
                            !maleTerms.includes(row.gender.toLowerCase()) &&
                            !femaleTerms.includes(row.gender.toLowerCase())
                    );
                }
            }
            const pop = [
                // "Pop?",
                // "Pop",
                // "Pop/Indie",
                // "Pop/Rap",
                // "Pop lol",
                // "Electro Pop",
                // "Heavy Pop/Metal",
                // "Hyperpop",
                // "Country/Pop",
                // "Folk/Indie Pop",
                // "Poppy or Rocky or Alternativey or Jazzy Stuff",
                // "Pop, Jazz, Indie, Classical, Really Almost Everything!",
                // "Any",
                // "Folk-pop",

            ];
            const rock = [
                "Rock",
                // "Rock or Indie",
                // "Rock, Electronic Pop, Indie",
                // "Rock (indie, classic, alt, etc.)",
                // "Alternative Rock",
                // "Rock/Alternative",
                // "Folk-Rock",
                // "Indie and Alt Rock",
                // "Late 2000's and Early 2010's - Rock, Punk, Alternative",
                // "Folk / Alt Rock",
                // "Classic Rock",
                // "Poppy or Rocky or Alternativey or Jazzy Stuff",
                // "Any",

            ];
            const indie = [
                // "Indie",
                // "Indie/Alt",
                // "Indie and Alt Rock",
                // "Indie?",
                // "Folk/Indie Pop",
                // "Pop, Jazz, Indie, Classical, Really Almost Everything!",
                // "Any",



            ];
            const jazz = [
                // "Jazz",
                // "Poppy or Rocky or Alternativey or Jazzy Stuff",
                // "Pop, Jazz, Indie, Classical, Really Almost Everything!",
                // "Any",
                // "Big band/40s/50s/60s",
            ];
            const alt = [
                // "Indie/Alt",
                // "Alt",
                // "Alternative",
                // "Alternative Rock",
                // "Rock/Alternative",
                // "Indie and Alt Rock",
                // "Late 2000's and Early 2010's - Rock, Punk, Alternative",
                // "Folk / Alt Rock",
                // "Poppy or Rocky or Alternativey or Jazzy Stuff",
                // "Any",

            ];
            const metal = [
                "Metal",
                // "Heavy Pop/Metal",
                // "Progressive Metal",
                // "Heavy Metal or R&B",
                // "Any",
            ];
            const folk = [
            //     "Folk",
            //     "Folk-pop",
            //     "Folk-Rock",
            //     "Folk Punk",
            //     "Folk / Alt Rock",
            //     "Country/Pop",
            //     "Country",
            //     "Folk/Indie Pop",
            //     "Folk Music",
            //     "Any",
            //     "Hip hop / country",
            //     "Folk and Bluegrass",
            ];
            const other = [
                // "Ambient",
                // "Orchestral or EDM",
                // "Video Game or Movie Scores",
                // "Bachat or Cumbias",
                // "Heavy Metal or R&B",
                // "Funk",
                // "Pop, Jazz, Indie, Classical, Really Almost Everything!",
                // "Any",
                // "Hip hop / country",
            ];
            // for(let i = 0; i < lolData.length; i++) {
            //     if(lolData[i]favoriteGenre.includes.toLowerCase('pop')) {
            //         // pop.push(filteredData[i].favoriteGenre);
            //         print(lolData[i].favoriteGenre);
            //         print("It's Pop");
            //     } else if(lolData[i].favoriteGenre.includes.toLowerCase('rock')) {
            //         // rock.push(filteredData[i].favoriteGenre);
            //         print(lolData[i].favoriteGenre);
            //         print("It's rock");
            //     } else if(lolData[i].favoriteGenre.includes.toLowerCase('indie')) {
            //         // indie.push(filteredData[i].favoriteGenre);
            //         print(lolData[i].favoriteGenre);
            //         print("It's indie");
            //     } else if(lolData[i].favoriteGenre.includes.toLowerCase('jazz')) {
            //         // jazz.push(filteredData[i].favoriteGenre);
            //         print(lolData[i].favoriteGenre);
            //         print("It's jazz");
            //     } else if(lolData[i].favoriteGenre.includes.toLowerCase('alt')) {
            //         // alt.push(filteredData[i].favoriteGenre);
            //         print(lolData[i].favoriteGenre);
            //         print("It's alt");
            //     } else if(lolData[i].favoriteGenre.includes.toLowerCase('metal')) {
            //         // metal.push(filteredData[i].favoriteGenre);
            //         print(lolData[i].favoriteGenre);
            //         print("It's popmetal");
            //     } else if(lolData[i].favoriteGenre.includes.toLowerCase('folk')) {
            //         // folk.push(filteredData[i].favoriteGenre);
            //         print(lolData[i].favoriteGenre);
            //         print("It's folk");
            //     }
            //     else{
            //         // other.push(filteredData[i].favoriteGenre);
            //         print(lolData[i].favoriteGenre);
            //         print("It's other");
            //     }
            // }
            // for (let i = 0; i < lolData.length; i++) {
            //     let genre = lolData[i].favoriteGenre; // Access favoriteGenre
            
            //     if (genre && typeof genre === "string") { // Ensure genre is defined and is a string
            //         genre = genre.toLowerCase(); // Convert to lowercase for case-insensitive matching
            
            //         if (genre.includes('pop')) {
            //             pop.push(lolData[i].favoriteGenre);
            //             console.log(genre);
            //             console.log("It's Pop");
            //         } else if (genre.includes('rock')) {
            //             rock.push(lolData[i].favoriteGenre);
            //             console.log(genre);
            //             console.log("It's Rock");
            //         } else if (genre.includes('indie')) {
            //             indie.push(lolData[i].favoriteGenre);
            //             console.log(genre);
            //             console.log("It's Indie");
            //         } else if (genre.includes('jazz')) {
            //             jazz.push(lolData[i].favoriteGenre);
            //             console.log(genre);
            //             console.log("It's Jazz");
            //         } else if (genre.includes('alt')) {
            //             alt.push(lolData[i].favoriteGenre);
            //             console.log(genre);
            //             console.log("It's Alt");
            //         } else if (genre.includes('metal')) {
            //             metal.push(lolData[i].favoriteGenre);
            //             console.log(genre);
            //             console.log("It's Metal");
            //         } else if (genre.includes('folk')) {
            //             folk.push(lolData[i].favoriteGenre);
            //             console.log(genre);
            //             console.log("It's Folk");
            //         } else {
            //             other.push(lolData[i].favoriteGenre);
            //             console.log(genre);
            //             console.log("It's Other");
            //         }
            //     } else {
            //         console.log("favoriteGenre is not valid:", genre);
            //     }
            // }
            for (let i = 0; i < lolData.length; i++) {
                let genre = lolData[i].favoriteGenre; // Access favoriteGenre
                
                if (genre && typeof genre === "string") { // Ensure genre is defined and is a string
                    let lowerGenre = genre.toLowerCase(); // Lowercase for consistent matching
                    let flag = false; // Flag to check if the genre was matched
                    if (lowerGenre.includes('pop')) {
                        pop.push(lowerGenre);
                        flag = true;
                    } if (lowerGenre.includes('rock')) {
                        rock.push(lowerGenre);
                        flag = true;
                    } if (lowerGenre.includes('indie')) {
                        indie.push(lowerGenre);
                        flag = true;
                    } if (lowerGenre.includes('jazz')) {
                        jazz.push(lowerGenre);
                        flag = true;
                    } if (lowerGenre.includes('alt')) {
                        alt.push(lowerGenre);
                        flag = true;
                    } if (lowerGenre.includes('metal')) {
                        metal.push(lowerGenre);
                        flag = true;
                    } if (lowerGenre.includes('folk')) {
                        folk.push(lowerGenre);
                        flag = true;
                    } 
                    if (!flag) {
                        other.push(lowerGenre);
                    }
                } else {
                    console.log("Invalid favoriteGenre:", genre);
                }
            }
            
              
            // if (this.state.favoriteGenre !== '') {
            //     if (this.state.favoriteGenre === 'Pop') {
            //         filteredData = filteredData.filter(
            //             (row) => pop.includes(row.favoriteGenre.toLowerCase())
            //         );
            //     } else if (this.state.favoriteGenre === 'Rock') {
            //         filteredData = filteredData.filter(
            //             (row) => rock.includes(row.favoriteGenre.toLowerCase())
            //         );
            //     } else if (this.state.favoriteGenre === 'Indie') {
            //         filteredData = filteredData.filter(
            //             (row) => indie.includes(row.favoriteGenre.toLowerCase())
            //         );
            //     } else if (this.state.favoriteGenre === 'Jazz') {
            //         filteredData = filteredData.filter(
            //             (row) => jazz.includes(row.favoriteGenre.toLowerCase())
            //         );
            //     } else if (this.state.favoriteGenre === 'Alt') {
            //         filteredData = filteredData.filter(
            //             (row) => alt.includes(row.favoriteGenre.toLowerCase())
            //         );
            //     } else if (this.state.favoriteGenre === 'Metal') {
            //         filteredData = filteredData.filter(
            //             (row) => metal.includes(row.favoriteGenre.toLowerCase())
            //         );
            //     } else if (this.state.favoriteGenre === 'Folk') {
            //         filteredData = filteredData.filter(
            //             (row) => folk.includes(row.favoriteGenre.toLowerCase())
            //         );
            //     }
            //     else {
            //         filteredData = filteredData.filter(
            //             (row) => other.includes(row.favoriteGenre.toLowerCase())
            //         );
            //     }
            // }
            if (this.state.favoriteGenre !== '') {
                const genreFilter = this.state.favoriteGenre.toLowerCase(); // Lowercase the filter
            
                if (genreFilter === 'pop') {
                    filteredData = filteredData.filter((row) =>
                        pop.includes(row.favoriteGenre.toLowerCase())
                    );
                } else if (genreFilter === 'rock') {
                    filteredData = filteredData.filter((row) =>
                        rock.includes(row.favoriteGenre.toLowerCase())
                    );
                } else if (genreFilter === 'indie') {
                    filteredData = filteredData.filter((row) =>
                        indie.includes(row.favoriteGenre.toLowerCase())
                    );
                } else if (genreFilter === 'jazz') {
                    filteredData = filteredData.filter((row) =>
                        jazz.includes(row.favoriteGenre.toLowerCase())
                    );
                } else if (genreFilter === 'alt') {
                    filteredData = filteredData.filter((row) =>
                        alt.includes(row.favoriteGenre.toLowerCase())
                    );
                } else if (genreFilter === 'metal') {
                    filteredData = filteredData.filter((row) =>
                        metal.includes(row.favoriteGenre.toLowerCase())
                    );
                } else if (genreFilter === 'folk') {
                    filteredData = filteredData.filter((row) =>
                        folk.includes(row.favoriteGenre.toLowerCase())
                    );
                } else {
                    filteredData = filteredData.filter((row) =>
                        other.includes(row.favoriteGenre.toLowerCase())
                    );
                }
            }

            const nickleBack = [];

            for (let i = 0; i < lolData.length; i++) {
                if (lolData[i].favoriteArtist.toLowerCase().includes('nickleback')) {
                    nickleBack.push(lolData[i]);
                }
                else {
                    console.log("Not Nickleback");
                }
            }
            if (this.state.favoriteArtist !== '') {
                if (this.state.favoriteArtist === 'Nickleback') {
                    filteredData = filteredData.filter(
                        (row) => nickleBack.includes(row.favoriteArtist.toLowerCase())
                    );
                }
            }
            
            return (
                <React.Fragment>
                    {/* Render Header in the "header-1" div */}
                    <div id="header-1">
                        {this.renderHeader()}
                    </div>
                    {/* Render Filters and Table */}
                    <Filters
                        updateFormState={this.updateFormState}
                        ageRange={this.state.ageRange}
                        interestInMusicAge={this.state.interestInMusicAge}
                        gender={this.state.gender}
                        favoriteGenre={this.state.favoriteGenre}
                    />
                    <hr />
                    <DataTable dataToDisplay={filteredData} />
                </React.Fragment>
            );
        }
    }

    const lolData = [
        {
            "favoriteGenre": "Indie/Alt",
            "favoriteArtist": "Modest Mouse",
            "favoriteSong": "World at Large - Modest Mouse",
            "musicalTrainingBackground": "I am currently studying/learning/performing music collegiately",
            "interestInMusicAge": "6-10",
            "ageRange": "16-20",
            "gender": "Female",
            "professionSchooling": "Pursuing BMs in music performance and education"
        },
        {
            "favoriteGenre": "Electro Pop",
            "favoriteArtist": "Kesha",
            "favoriteSong": "Moon Will Sing",
            "musicalTrainingBackground": "I played an instrument during early development",
            "interestInMusicAge": "6-10",
            "ageRange": "16-20",
            "gender": "Male",
            "professionSchooling": "University"
        },
        {
            "favoriteGenre": "Alternative",
            "favoriteArtist": "Rare Americans",
            "favoriteSong": "Mr. Please - Rare Americans",
            "musicalTrainingBackground": "I am currently studying/learning/performing music collegiately",
            "interestInMusicAge": "11-15",
            "ageRange": "16-20",
            "gender": "Non-binary",
            "professionSchooling": "Music Education"
        },
        {
            "favoriteGenre": "Orchestral or EDM",
            "favoriteArtist": "Hans Zimmer",
            "favoriteSong": "Press Start",
            "musicalTrainingBackground": "I played an instrument during early development",
            "interestInMusicAge": "19-25",
            "ageRange": "16-20",
            "gender": "Male",
            "professionSchooling": "Games Interactive Media and Mobile"
        },
        {
            "favoriteGenre": "Alternative Rock",
            "favoriteArtist": "Twenty One Pilots",
            "favoriteSong": "The Craving by Twenty One Pilots",
            "musicalTrainingBackground": "I played an instrument in middle school",
            "interestInMusicAge": "6-10",
            "ageRange": "21-30",
            "gender": "Female",
            "professionSchooling": "GIMM Student - Senior"
        },
        {
            "favoriteGenre": "Alternative",
            "favoriteArtist": "Motionless In White",
            "favoriteSong": "Rats by MiW",
            "musicalTrainingBackground": "I've never played an instrument",
            "interestInMusicAge": "Ages 0-5",
            "ageRange": "16-20",
            "gender": "Female",
            "professionSchooling": "GIMM"
        },
        {
            "favoriteGenre": "Rock/Alternative",
            "favoriteArtist": "Hozier",
            "favoriteSong": "Chasing Cars - Snow Patrol",
            "musicalTrainingBackground": "I currently play an instrument as a hobby",
            "interestInMusicAge": "Ages 0-5",
            "ageRange": "21-30",
            "gender": "Nonbinary",
            "professionSchooling": "GIMM/Game Development"
        },
        {
            "favoriteGenre": "Pop",
            "favoriteArtist": "NF",
            "favoriteSong": "Hope",
            "musicalTrainingBackground": "I played an instrument in high school",
            "interestInMusicAge": "Ages 0-5",
            "ageRange": "21-30",
            "gender": "Male",
            "professionSchooling": "College Student"
        },
        {
            "favoriteGenre": "Heavy Pop/Metal",
            "favoriteArtist": "DON BROCO",
            "favoriteSong": "Technology by DON BROCO",
            "musicalTrainingBackground": "I've never played an instrument",
            "interestInMusicAge": "11-15",
            "ageRange": "16-20",
            "gender": "Male",
            "professionSchooling": "In-College"
        },
        {
            "favoriteGenre": "Alternative Rock",
            "favoriteArtist": "Willow",
            "favoriteSong": "Ur a <stranger>",
            "musicalTrainingBackground": "I currently play an instrument as a hobby",
            "interestInMusicAge": "Ages 0-5",
            "ageRange": "16-20",
            "gender": "Bio female",
            "professionSchooling": "College for GIMM"
        },
        {
            "favoriteGenre": "Hyperpop",
            "favoriteArtist": "Brakence",
            "favoriteSong": "Introvert",
            "musicalTrainingBackground": "I played an instrument in middle school",
            "interestInMusicAge": "11-15",
            "ageRange": "21-30",
            "gender": "Female",
            "professionSchooling": "Pharmacy tech, schooling: GIMM"
        },
        {
            "favoriteGenre": "Video Game or Movie Scores",
            "favoriteArtist": "Em Beihold",
            "favoriteSong": "Beethoven's Egmont Overture or the deleted song from the Lorax, 'Biggering'",
            "musicalTrainingBackground": "I currently play an instrument as a hobby",
            "interestInMusicAge": "6-10",
            "ageRange": "16-20",
            "gender": "Girl",
            "professionSchooling": "Graduated high school, currently a junior in college. Studied music for a year and a half, now studying Spanish. First-generation student"
        },
        {
            "favoriteGenre": "Pop",
            "favoriteArtist": "Can’t pick one",
            "favoriteSong": "Depends on my mood",
            "musicalTrainingBackground": "I played an instrument during early development",
            "interestInMusicAge": "6-10",
            "ageRange": "21-30",
            "gender": "Female",
            "professionSchooling": "GIMM"
        },
        {
            "favoriteGenre": "Folk-Rock",
            "favoriteArtist": "The Crane Wives",
            "favoriteSong": "Sleeping Giants",
            "musicalTrainingBackground": "I played an instrument in middle school",
            "interestInMusicAge": "6-10",
            "ageRange": "21-30",
            "gender": "Do you have a warrant?",
            "professionSchooling": "College Student"
        },
        {
            "favoriteGenre": "Indie and Alt Rock",
            "favoriteArtist": "Waveform*",
            "favoriteSong": "Easy by Waveform*",
            "musicalTrainingBackground": "I currently play an instrument as a hobby",
            "interestInMusicAge": "Ages 0-5",
            "ageRange": "16-20",
            "gender": "Female",
            "professionSchooling": "GIMM major at BSU"
        },
        {
            "favoriteGenre": "Pop",
            "favoriteArtist": "Beabadoobee",
            "favoriteSong": "Agnes - Glass Animals",
            "musicalTrainingBackground": "I currently play an instrument as a hobby",
            "interestInMusicAge": "11-15",
            "ageRange": "16-20",
            "gender": "Female",
            "professionSchooling": "College Student"
        },
        {
            "favoriteGenre": "Rock",
            "favoriteArtist": "Pearl Jam",
            "favoriteSong": "Go",
            "musicalTrainingBackground": "I currently play an instrument as a hobby",
            "interestInMusicAge": "Ages 0-5",
            "ageRange": "21-30",
            "gender": "Male",
            "professionSchooling": "GIMM / Game Design"
        },
        {
            "favoriteGenre": "Ambient",
            "favoriteArtist": "C418/Lena Raine",
            "favoriteSong": "Sweden",
            "musicalTrainingBackground": "I played an instrument in high school",
            "interestInMusicAge": "16-18",
            "ageRange": "21-30",
            "gender": "Male",
            "professionSchooling": "GIMM Program"
        },
        {
            "favoriteGenre": "Alternative Rock",
            "favoriteArtist": "The Neighbourhood",
            "favoriteSong": "Female Robbery",
            "musicalTrainingBackground": "I played an instrument in middle school",
            "interestInMusicAge": "16-18",
            "ageRange": "16-20",
            "gender": "Male",
            "professionSchooling": "GIMM"
        },
        {
            "favoriteGenre": "Orchestral",
            "favoriteArtist": "Thomas Bergersen",
            "favoriteSong": "Memoria (by Thomas Bergersen)",
            "musicalTrainingBackground": "I've never played an instrument",
            "interestInMusicAge": "11-15",
            "ageRange": "21-30",
            "gender": "Male",
            "professionSchooling": "Game Design"
        },
        {
            "favoriteGenre": "Metal",
            "favoriteArtist": "Beast in Black",
            "favoriteSong": "Equus by Ne Obliviscaris",
            "musicalTrainingBackground": "I played an instrument in middle school",
            "interestInMusicAge": "6-10",
            "ageRange": "21-30",
            "gender": "Male",
            "professionSchooling": "GIMM"
        },
        {
            "favoriteGenre": "Progressive Metal",
            "favoriteArtist": "Sleep Token",
            "favoriteSong": "Take Me Back to Eden",
            "musicalTrainingBackground": "I currently play an instrument as a hobby",
            "interestInMusicAge": "Ages 0-5",
            "ageRange": "31-40",
            "gender": "Female",
            "professionSchooling": "Games and Interactive Multimedia"
        },
        {
            "favoriteGenre": "Rock",
            "favoriteArtist": "Skillet",
            "favoriteSong": "On My Own - Ashes Remain",
            "musicalTrainingBackground": "I currently play an instrument as a hobby",
            "interestInMusicAge": "11-15",
            "ageRange": "16-20",
            "gender": "Male",
            "professionSchooling": "Dishwasher/Second Year @ BSU"
        },
        {
            "favoriteGenre": "Rock",
            "favoriteArtist": "Set It Off",
            "favoriteSong": "Hibana",
            "musicalTrainingBackground": "I played an instrument during early development",
            "interestInMusicAge": "6-10",
            "ageRange": "21-30",
            "gender": "Non-binary",
            "professionSchooling": "College Graduate"
        },
        {
            "favoriteGenre": "Indie?",
            "favoriteArtist": "Chapel Rhoan",
            "favoriteSong": "You - Dodie",
            "musicalTrainingBackground": "I am currently studying/learning/performing music collegiately",
            "interestInMusicAge": "Ages 0-5",
            "ageRange": "21-30",
            "gender": "Female",
            "professionSchooling": "Film and Television Arts BFA"
        },
        {
            "favoriteGenre": "Late 2000's and Early 2010's - Rock, Punk, Alternative",
            "favoriteArtist": "Rise Against",
            "favoriteSong": "Survive",
            "musicalTrainingBackground": "I've never played an instrument",
            "interestInMusicAge": "11-15",
            "ageRange": "31-40",
            "gender": "Male",
            "professionSchooling": "Professor / Ph.D."
        },
        {
            "favoriteGenre": "Folk Punk",
            "favoriteArtist": "Pigeon Pit",
            "favoriteSong": "Hot Knives",
            "musicalTrainingBackground": "I currently play an instrument as a hobby",
            "interestInMusicAge": "16-18",
            "ageRange": "16-20",
            "gender": "N/A",
            "professionSchooling": "Junior in college"
        },
        {
            "favoriteGenre": "Rock",
            "favoriteArtist": "It varies. Right now I'm listening to a lot of Set It Off and All Time Low",
            "favoriteSong": "Right now it's The Emptiness Machine by Linkin Park",
            "musicalTrainingBackground": "I am currently studying/learning/performing music collegiately",
            "interestInMusicAge": "6-10",
            "ageRange": "16-20",
            "gender": "Female",
            "professionSchooling": "Sound Designer and I went to Idaho Fine Arts Academy for middle and high school"
        },
        {
            "favoriteGenre": "Bachata or Cumbias",
            "favoriteArtist": "Natanael Cano or Eslabon Armado",
            "favoriteSong": "Mi Bello Angel",
            "musicalTrainingBackground": "I played an instrument in high school",
            "interestInMusicAge": "11-15",
            "ageRange": "16-20",
            "gender": "Female",
            "professionSchooling": "Pre-Nursing"
        },
        {
            "favoriteGenre": "Folk / Alt Rock",
            "favoriteArtist": "Noah Kahan or Hozier",
            "favoriteSong": "Can’t pick.",
            "musicalTrainingBackground": "I've never played an instrument",
            "interestInMusicAge": "11-15",
            "ageRange": "16-20",
            "gender": "Male",
            "professionSchooling": "High School"
        },
        {
            "favoriteGenre": "Classic Rock",
            "favoriteArtist": "Electric Light Orchestra",
            "favoriteSong": "Midnight Blue",
            "musicalTrainingBackground": "I am currently studying/learning/performing music collegiately",
            "interestInMusicAge": "6-10",
            "ageRange": "21-30",
            "gender": "Female",
            "professionSchooling": "Previously Music Ed, now Visual Arts in Photography"
        },
        {
            "favoriteGenre": "Indie",
            "favoriteArtist": "Fall Out Boy",
            "favoriteSong": "Who Are You, Really? By Mikky Ekko",
            "musicalTrainingBackground": "I am currently studying/learning/performing music collegiately",
            "interestInMusicAge": "6-10",
            "ageRange": "16-20",
            "gender": "Non-binary/genderqueer",
            "professionSchooling": "Creative Writing"
        },
        {
            "favoriteGenre": "Country/Pop",
            "favoriteArtist": "Noah Kahan",
            "favoriteSong": "New Perspective - Noah Kahan",
            "musicalTrainingBackground": "I played an instrument in high school",
            "interestInMusicAge": "6-10",
            "ageRange": "16-20",
            "gender": "Female",
            "professionSchooling": "Taking medical classes in preparation for med school"
        },
        {
            "favoriteGenre": "Jazz",
            "favoriteArtist": "SEATBELTS",
            "favoriteSong": "Gotta Knock a Little Harder",
            "musicalTrainingBackground": "I am a professional musician",
            "interestInMusicAge": "6-10",
            "ageRange": "16-20",
            "gender": "Male",
            "professionSchooling": "Cybersecurity - USAF"
        },
        {
            "favoriteGenre": "Classic Rock",
            "favoriteArtist": "The Beatles",
            "favoriteSong": "Everlong by the Foo Fighters",
            "musicalTrainingBackground": "I am currently studying/learning/performing music collegiately",
            "interestInMusicAge": "16-18",
            "ageRange": "16-20",
            "gender": "Male",
            "professionSchooling": "Biological Sciences"
        },
        {
            "favoriteGenre": "Heavy Metal or R&B",
            "favoriteArtist": "Sade",
            "favoriteSong": "Is It a Crime?",
            "musicalTrainingBackground": "I played an instrument in high school",
            "interestInMusicAge": "11-15",
            "ageRange": "16-20",
            "gender": "Female",
            "professionSchooling": "High School"
        },
        {
            "favoriteGenre": "Country",
            "favoriteArtist": "Tucker Wetmore",
            "favoriteSong": "You, Honey",
            "musicalTrainingBackground": "I currently play an instrument as a hobby",
            "interestInMusicAge": "Ages 0-5",
            "ageRange": "16-20",
            "gender": "Female",
            "professionSchooling": "BA in Elementary Ed"
        },
        {
            "favoriteGenre": "Metal",
            "favoriteArtist": "Tesseract",
            "favoriteSong": "Graves by Caligula's Horse (but it changes often)",
            "musicalTrainingBackground": "I currently play an instrument as a hobby",
            "interestInMusicAge": "6-10",
            "ageRange": "21-30",
            "gender": "Male",
            "professionSchooling": "Software Engineer, Computer Science BS"
        },
        {
            "favoriteGenre": "Poppy or Rocky or Alternativey or Jazzy Stuff",
            "favoriteArtist": "Beyonce",
            "favoriteSong": "Blue Bayou Linda Ronstadt",
            "musicalTrainingBackground": "I am currently studying/learning/performing music collegiately",
            "interestInMusicAge": "11-15",
            "ageRange": "16-20",
            "gender": "Man",
            "professionSchooling": "In college for music performance"
        },
        {
            "favoriteGenre": "Pop/Indie",
            "favoriteArtist": "Hozier",
            "favoriteSong": "Into Yesterday by Sugar Ray",
            "musicalTrainingBackground": "I currently play an instrument as a hobby",
            "interestInMusicAge": "11-15",
            "ageRange": "21-30",
            "gender": "Female",
            "professionSchooling": "BSU graduate"
        },
        {
            "favoriteGenre": "Pop",
            "favoriteArtist": "The Weeknd",
            "favoriteSong": "Blinding Lights by The Weeknd",
            "musicalTrainingBackground": "I am a professional musician",
            "interestInMusicAge": "Ages 0-5",
            "ageRange": "21-30",
            "gender": "Male",
            "professionSchooling": "Music"
        },
        {
            "favoriteGenre": "Folk/Indie Pop",
            "favoriteArtist": "The National Park Band",
            "favoriteSong": "As We Ran",
            "musicalTrainingBackground": "I currently play an instrument as a hobby",
            "interestInMusicAge": "11-15",
            "ageRange": "16-20",
            "gender": "Male",
            "professionSchooling": "High School"
        },
        {
            "favoriteGenre": "Country",
            "favoriteArtist": "",
            "favoriteSong": "",
            "musicalTrainingBackground": "I am currently studying/learning/performing music collegiately",
            "interestInMusicAge": "6-10",
            "ageRange": "16-20",
            "gender": "Male",
            "professionSchooling": "Music Education at BSU"
        },
        {
            "favoriteGenre": "Funk",
            "favoriteArtist": "Lawrence",
            "favoriteSong": "Poems-Couch",
            "musicalTrainingBackground": "I am currently studying/learning/performing music collegiately",
            "interestInMusicAge": "Ages 0-5",
            "ageRange": "16-20",
            "gender": "Female",
            "professionSchooling": "Music Ed Undergrad"
        },
        {
            "favoriteGenre": "R&B",
            "favoriteArtist": "4batz",
            "favoriteSong": "LOVE.FEAT.ZACARI-Kendrick Lamar",
            "musicalTrainingBackground": "I've never played an instrument",
            "interestInMusicAge": "11-15",
            "ageRange": "16-20",
            "gender": "Male",
            "professionSchooling": "High School"
        },
        {
            "favoriteGenre": "Pop, Jazz, Indie, Classical, Really Almost Everything!",
            "favoriteArtist": "Either Fleet Foxes or Vulfpeck",
            "favoriteSong": "Smile Meditation (Instrumental) by Vulfpeck",
            "musicalTrainingBackground": "I am currently studying/learning/performing music collegiately",
            "interestInMusicAge": "6-10",
            "ageRange": "16-20",
            "gender": "Male",
            "professionSchooling": "Music Education: Trombone at Boise State University"
        },
        {
            "favoriteGenre": "Folk Music",
            "favoriteArtist": "Hozier",
            "favoriteSong": "July by Hozier",
            "musicalTrainingBackground": "I played an instrument in high school",
            "interestInMusicAge": "6-10",
            "ageRange": "16-20",
            "gender": "Female",
            "professionSchooling": "Currently in college"
        },
        {
            "favoriteGenre": "Any",
            "favoriteArtist": "HalaCG",
            "favoriteSong": "Swing Swing by All American Rejects",
            "musicalTrainingBackground": "I am currently studying/learning/performing music collegiately",
            "interestInMusicAge": "Ages 0-5",
            "ageRange": "16-20",
            "gender": "Female",
            "professionSchooling": "Music/Environmental Science Major"
        },
        {
            "favoriteGenre": "Pop/Rap",
            "favoriteArtist": "Giveon",
            "favoriteSong": "",
            "musicalTrainingBackground": "I played an instrument in high school",
            "interestInMusicAge": "11-15",
            "ageRange": "16-20",
            "gender": "Male",
            "professionSchooling": "Mechanical Engineering"
        },
        {
            "favoriteGenre": "Hip hop / country",
            "favoriteArtist": "Abby Anderson",
            "favoriteSong": "If You Killed Somebody by Abby Anderson",
            "musicalTrainingBackground": "I played an instrument in high school",
            "interestInMusicAge": "6-10",
            "ageRange": "16-20",
            "gender": "Female",
            "professionSchooling": "I don’t have any, but would love to go into Veterinary Medicine"
        },
        {
            "favoriteGenre": "Rock, Electronic Pop, Indie",
            "favoriteArtist": "Hollywood Undead",
            "favoriteSong": "I Get Wet by Andrew W.K.",
            "musicalTrainingBackground": "I played an instrument in middle school",
            "interestInMusicAge": "Ages 0-5",
            "ageRange": "16-20",
            "gender": "Woman",
            "professionSchooling": "Freshman in college"
        },
        {
            "favoriteGenre": "Rock or Indie",
            "favoriteArtist": "Mac DeMarco",
            "favoriteSong": "",
            "musicalTrainingBackground": "I am currently studying/learning/performing music collegiately",
            "interestInMusicAge": "6-10",
            "ageRange": "16-20",
            "gender": "Cis Woman",
            "professionSchooling": "Music Ed"
        },
        {
            "favoriteGenre": "Folk-pop",
            "favoriteArtist": "Noah Kahan",
            "favoriteSong": "The View Between Villages",
            "musicalTrainingBackground": "I played an instrument in high school",
            "interestInMusicAge": "11-15",
            "ageRange": "16-20",
            "gender": "Female",
            "professionSchooling": "Radiology"
        },
        {
            "favoriteGenre": "Big Band/40s/50s/60s",
            "favoriteArtist": "Hans Zimmer/C418/ Scott Bradley’s Postmodern Jukebox",
            "favoriteSong": "Jingle Jangle Jingle",
            "musicalTrainingBackground": "I currently play an instrument as a hobby",
            "interestInMusicAge": "11-15",
            "ageRange": "16-20",
            "gender": "Male",
            "professionSchooling": "Baylor"
        },
        {
            "favoriteGenre": "Pop?",
            "favoriteArtist": "Laufey",
            "favoriteSong": "n/a",
            "musicalTrainingBackground": "I played an instrument in high school",
            "interestInMusicAge": "6-10",
            "ageRange": "16-20",
            "gender": "Female",
            "professionSchooling": "Attending college"
        },
        {
            "favoriteGenre": "Folk and Bluegrass",
            "favoriteArtist": "The Arcadian Wild",
            "favoriteSong": "San Francisco by Scott McKenzie",
            "musicalTrainingBackground": "I am currently studying/learning/performing music collegiately",
            "interestInMusicAge": "6-10",
            "ageRange": "16-20",
            "gender": "Female",
            "professionSchooling": "Music Education Major at Boise State"
        },
        {
            "favoriteGenre": "Pop",
            "favoriteArtist": "Fly By Midnight",
            "favoriteSong": "In The Night by Fly By Midnight",
            "musicalTrainingBackground": "I am currently studying/learning/performing music collegiately",
            "interestInMusicAge": "Ages 0-5",
            "ageRange": "21-30",
            "gender": "Male",
            "professionSchooling": "Music Education Major"
        },
        {
            "favoriteGenre": "Pop/Indie",
            "favoriteArtist": "Halsey",
            "favoriteSong": "Hopeless by Halsey",
            "musicalTrainingBackground": "I am currently studying/learning/performing music collegiately",
            "interestInMusicAge": "6-10",
            "ageRange": "16-20",
            "gender": "Gender fluid femme",
            "professionSchooling": "College Student"
        },
        {
            "favoriteGenre": "Rock",
            "favoriteArtist": "Slipknot, Disturbed, 3 Doors Down",
            "favoriteSong": "Snuff",
            "musicalTrainingBackground": "I've played an instrument in the last four years (if that's high school age, pick the one above)",
            "interestInMusicAge": "6-10",
            "ageRange": "16-20",
            "gender": "Female",
            "professionSchooling": "Creative writing"
        },
        {
            "favoriteGenre": "Alternative",
            "favoriteArtist": "Rex Orange County",
            "favoriteSong": "4 in the Morning- Rex Orange County",
            "musicalTrainingBackground": "I played an instrument in high school",
            "interestInMusicAge": "11-15",
            "ageRange": "16-20",
            "gender": "Female",
            "professionSchooling": "Undergraduate student at Boise State"
        },
        {
            "favoriteGenre": "Indie/Pop",
            "favoriteArtist": "Stray Kids",
            "favoriteSong": "Charmer by Stray Kids",
            "musicalTrainingBackground": "I currently play an instrument as a hobby",
            "interestInMusicAge": "6-10",
            "ageRange": "21-30",
            "gender": "Non-Binary",
            "professionSchooling": "Liberal Studies Major at Fresno State"
        },
        {
            "favoriteGenre": "Rock",
            "favoriteArtist": "Ice Nine Kills or Ariana Grande",
            "favoriteSong": "A Work Of Art by Ice Nine Kills and NAIL5 by Wage War",
            "musicalTrainingBackground": "I played an instrument in high school",
            "interestInMusicAge": "Ages 0-5",
            "ageRange": "16-20",
            "gender": "Female",
            "professionSchooling": "Nail Tech"
        },
        {
            "favoriteGenre": "Rock (indie, classic, alt, etc.)",
            "favoriteArtist": "Twenty One Pilots",
            "favoriteSong": "Never Thought by Mel Bryant & the Mercy Makers",
            "musicalTrainingBackground": "I currently play an instrument as a hobby",
            "interestInMusicAge": "6-10",
            "ageRange": "16-20",
            "gender": "Girl (probably)",
            "professionSchooling": "Going for a Creative Writing BFA at BSU"
        },
        {
            "favoriteGenre": "Pop lol",
            "favoriteArtist": "JVKE",
            "favoriteSong": "This is what autumn feels like",
            "musicalTrainingBackground": "I am currently studying/learning/performing music collegiately",
            "interestInMusicAge": "11-15",
            "ageRange": "16-20",
            "gender": "Female",
            "professionSchooling": "Undergraduate Student"
        },
        {
            "favoriteGenre": "Indie or R&B or Pop",
            "favoriteArtist": "Adam Melchor",
            "favoriteSong": "I can’t choose!",
            "musicalTrainingBackground": "I currently play an instrument as a hobby",
            "interestInMusicAge": "Ages 0-5",
            "ageRange": "21-30",
            "gender": "Female",
            "professionSchooling": "Masters student in Marketing"
        },
        {
            "favoriteGenre": "Metal",
            "favoriteArtist": "Tool",
            "favoriteSong": "Love You to Death by Type O Negative",
            "musicalTrainingBackground": "I've played an instrument in the last four years (if that's high school age, pick the one above)",
            "interestInMusicAge": "11-15",
            "ageRange": "21-30",
            "gender": "Female",
            "professionSchooling": "Teaching / Teaching Assistant"
        },
        {
            "favoriteGenre": "Pop",
            "favoriteArtist": "Taylor Swift",
            "favoriteSong": "Timeless by Taylor Swift",
            "musicalTrainingBackground": "I've played an instrument in the last four years (if that's high school age, pick the one above)",
            "interestInMusicAge": "6-10",
            "ageRange": "21-30",
            "gender": "Female",
            "professionSchooling": "Biology Pre-Medicine Major, Senior in College"
        },
        {
            "favoriteGenre": "Jazz Fusion",
            "favoriteArtist": "Masayoshi Takanaka",
            "favoriteSong": "Tropic Birds",
            "musicalTrainingBackground": "I am currently studying/learning/performing music collegiately",
            "interestInMusicAge": "16-18",
            "ageRange": "16-20",
            "gender": "Sigma",
            "professionSchooling": "Music Ed"
        },
        {
            "favoriteGenre": "Jazz",
            "favoriteArtist": "Muse",
            "favoriteSong": "Blue Rondo a la Turk",
            "musicalTrainingBackground": "I am currently studying/learning/performing music collegiately",
            "interestInMusicAge": "6-10",
            "ageRange": "16-20",
            "gender": "Male",
            "professionSchooling": "Music education"
        },
        {
            "favoriteGenre": "Jazz!",
            "favoriteArtist": "Esperanza Spalding!",
            "favoriteSong": "Summer Soft Stevie Wonder or I Am the Walrus The Beatles",
            "musicalTrainingBackground": "I am currently studying/learning/performing music collegiately",
            "interestInMusicAge": "6-10",
            "ageRange": "16-20",
            "gender": "Female",
            "professionSchooling": "Music performance major"
        },
        {
            "favoriteGenre": "Alternative",
            "favoriteArtist": "Bastille",
            "favoriteSong": "Distorted Light Beam",
            "musicalTrainingBackground": "I currently play an instrument as a hobby",
            "interestInMusicAge": "6-10",
            "ageRange": "21-30",
            "gender": "Non-binary",
            "professionSchooling": "Toxicology graduate student"
        },
        {
            "favoriteGenre": "Indie",
            "favoriteArtist": "Rex Orange County",
            "favoriteSong": "McLeans Baby Boy",
            "musicalTrainingBackground": "I played an instrument in high school",
            "interestInMusicAge": "6-10",
            "ageRange": "16-20",
            "gender": "Female",
            "professionSchooling": "Sophomore geo major"
        },
        {
            "favoriteGenre": "Jazz",
            "favoriteArtist": "Count Basie",
            "favoriteSong": "https://music.youtube.com/watch?v=H7Vv_cf8WtI&feature=shared",
            "musicalTrainingBackground": "I currently play an instrument as a hobby",
            "interestInMusicAge": "11-15",
            "ageRange": "21-30",
            "gender": "Male",
            "professionSchooling": "Mechanical engineering"
        },
        {
            "favoriteGenre": "Rock",
            "favoriteArtist": "Babymetal",
            "favoriteSong": "Neo Aspect",
            "musicalTrainingBackground": "I currently play an instrument as a hobby",
            "interestInMusicAge": "6-10",
            "ageRange": "16-20",
            "gender": "Male",
            "professionSchooling": "Deliver driver"
        }
    ];

    // Initialize the container for both the header and table
    const container = document.getElementById('react-data-table');
    const root = ReactDOM.createRoot(container);

    root.render(<ReactDataTable originalData={lolData} />);
})();