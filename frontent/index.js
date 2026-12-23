
document.addEventListener("DOMContentLoaded", function () {

    const searchbutton = document.querySelector(".search-button");
    const userinput = document.querySelector(".user-input");
    const statsContainer = document.querySelector(".stats-container");
    const profile = document.querySelector("#profile");
    const circle = document.querySelector(".circle");
     const user = document.querySelector("#username");
      const img = document.querySelector("#image");

    const easyProgressCircle = document.querySelector(".easy-progress");
    const mediumProgressCircle = document.querySelector(".medium-progress");
    const hardProgressCircle = document.querySelector(".hard-progress");
    const hardproblem = document.querySelector(".hardlabel");
    const mediumproblem = document.querySelector(".mediumlabel");
    const easyproblem = document.querySelector(".easylabel");
    
    const srchHistory = document.querySelector("#search")
    const srchbtn = document.querySelector("#srchbtn")
    // Username Validation
    function validator_username(username) {

        if (username.trim() === "") {
            alert("Username should not be empty");
            return false;
        }

        const regex = /^[a-zA-Z0-9_-]{1,15}$/;
        const ismatching = regex.test(username);

        if (!ismatching) {
            alert("Username should be valid");
            return false;
        }

        return true;
    }
  img.style.display = "none";
    // 2. Fetch Details From Backend
    async function fetchdetails(username) {

        try {
            
            searchbutton.innerHTML = "Searching...";
            searchbutton.disabled = true;

            const response = await fetch(
                "https://leetmetrix.onrender.com/api/leetcode"
                ,
               {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        username: username
                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                statsContainer.innerText="username not found please provide valid username of leetcode";
                statsContainer.style.color = 'red';
            }

            // if (!data.data || !data.data.matchedUser) {
            //     throw new Error("Username not found");
            // }
  
            console.log("Fetched Data:", data);
            img.style.display = "block";
            user.innerText =data.data.matchedUser.username;
            user.style.color = "White";
            img.src = data.data.matchedUser.profile.userAvatar;
            img.width=150;
            img.height = 150;
            const full_data =data.data.matchedUser.submitStats.acSubmissionNum;
            const easy_problem = full_data[1];
            const medium_problem = full_data[2];
            const hard_problem = full_data[3];

            const solved = [
                  easy_problem["count"],
                  medium_problem["count"],
                  hard_problem["count"],
            ];
            const circles = [
                easyProgressCircle,
                mediumProgressCircle,
                hardProgressCircle
            ]
            const total_problem = full_data[0]["count"];

            for(let i=0;i<solved.length;i++){
                progress = Math.round((solved[i]/total_problem)*100,2)
              circles[i].innerText =  `${progress}%`;
              
              circles[i].style.setProperty(
                 "--progress-degree",
                  `${progress}%`
            )
            }
            
          
            hardproblem.innerText =`Difficulty Level -: ${hard_problem["difficulty"]}
                                    Problem Solved -: ${hard_problem["count"]}
                                    Total Submission -: ${hard_problem["submissions"]}`;
            hardproblem.style.color = 'red';
            mediumproblem.innerText = `Difficulty Level -: ${medium_problem["difficulty"]}
                                    Problem Solved -: ${medium_problem["count"]}
                                    Total Submission -: ${medium_problem["submissions"]}`;
            mediumproblem.style.color = 'yellow';
            easyproblem.innerText = `Difficulty Level -: ${easy_problem["difficulty"]}
                                    Problem Solved -: ${easy_problem["count"]}
                                    Total Submission -: ${easy_problem["submissions"]}`;
            easyproblem.style.color = 'green';
            console.table(full_data);

          

        }

        catch (error) {

            console.error("Error:", error);

            statsContainer.innerHTML =
                `<p>${error.message}</p>`;
            statsContainer.style.color = "red";

        }

        finally {

            searchbutton.disabled = false;
            searchbutton.innerHTML = "Search";

        }
    }


    // Search Button Event
    searchbutton.addEventListener("click", function () {

    const username = userinput.value.trim();

    if (validator_username(username)) {

        console.log("Login successfully");

        fetchdetails(username);

    }


    });
    // srchbtn.addEventListener("click",async ()=>{
    //     try{
    //         srchbtn.innerText = "Searching...";
    //         srchbtn.disabled = true;
    //        const result = await fetch('http://localhost:3000/api/history',{
    //         method:'GET'
    //        }
    //        )
    //     const data = await result.json();
    //     console.log("hello",data);
    //         const li = document.createElement("li");
    //         li.innerText = `Username ${data[0]["username"]} 
    //         time ${data[0]["searched_at"]}`;
    //         srchHistory.append(li);
    //     }catch(error){
    //      console.error("We failed to get show the details",error);
    //      console.log(error)

    //     } 
    //     finally{
    //         srchbtn.innerText = "Search History";
    //         srchbtn.disabled = false;
    //     }
    // })

});



