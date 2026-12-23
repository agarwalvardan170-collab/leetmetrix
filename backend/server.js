// add the database
const pool = require("./db");
//import '../frontent/index'
const express = require("express")
 const cors = require("cors")

 const app = express();
 
 //Middelware
 app.use(cors());
app.use(express.json());

  //GET Route
 app.get("/",async (req,res)=>{
    try{
        const result = await pool.query("SELECT NOW()");
        res.json({
            message:"Neon Database Connected Successfully",
            time:result.rows[0].now
        })
      
    }catch(error){
        console.log("Error for connecting database",error.message);
        res.status(500).json({
            error:"Database connection failed"
        })
    }
});

app.post("/api/leetcode", async (req, res) => {
     
try{
  // 1 - frontent se username recieve karo
  const username = req.body.username;
  if (!username){
    return res.status(400).json({
      error:"usernamee is required"
    })

  }
  // 2 - step graph ql query
  const query = `query userSessionProgress($username: String!) {
                matchedUser(username: $username) {
                 username
                    profile {
                       userAvatar
                       realName
                     }
                    submitStats {
                        acSubmissionNum {
                            difficulty
                            count
                            submissions
                        }
                    }
                }
            }
        `;
    // step -3 leetcode api ko request bhejo 

      const response = await fetch(
     "https://leetcode.com/graphql/",
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json",
                    "Referer": "https://leetcode.com/"
                },

                body: JSON.stringify({
                    query: query,
                    variables: {
                        username: username
                    }
                })
            }
    );
  

    //step -4 recieve the response
    const responseText = await response.text();
     console.log("LeetCode status:", response.status);
      console.log("Status:", response.status);

console.log("Content Type:", response.headers.get("content-type"));

console.log("Response Body:", responseText.slice(0, 500));

     if(!(response.ok)){
      return res.status(502).json({
        error: `leetcode request failed:${response.status}`
      })
     };
     let data;

        try {
           data = JSON.parse(responseText);
        } catch {
            return res.status(502).json({
                error: "LeetCode returned an invalid response"
            });
        }
          // Step 6: Error check
        if (data.errors?.length) {
            return res.status(502).json({
                error: data.errors[0].message
           
            });
            
        }

        // Step 7: Username check
        if (!data.data?.matchedUser) {
            return res.status(404).json({
                error: "Username not found"
            });
        }

        const user = data.data.matchedUser;
        const stats = user.submitStats.acSubmissionNum;

        const total = stats.find(item=>item.difficulty === "All");
        const easy = stats.find(item => item.difficulty === "Easy");
        const medium = stats.find(item => item.difficulty === "Medium");
        const hard = stats.find(item => item.difficulty === "Hard");

        // Step 8: Frontend ko data return karo
        // Step 8: Database mein username save karo
await pool.query(
    "INSERT INTO search_history(USERNAME,TOTAL_QUESTION,EASY_QUESTION,MEDIUM_QUESTION,HARD_QUESTION,TOTAL_SUBMISSION) VALUES ($1,$2,$3,$4,$5,$6)",
    [username,
        total.count,
        easy.count,
        medium.count,
        hard.count,
        total.submissions
    ]
);
// Step 9: Frontend ko response bhejo
res.json(data);

    } catch (error) {

        console.error("Backend Error:", error);

        res.status(500).json({
            error: "Internal server error"
        });

    }

})

// server start
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
