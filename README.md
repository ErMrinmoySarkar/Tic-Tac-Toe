# Build A TIC-TAC-TOE Game 

# Features 🎯
    ❖	Any two players play this game (playerO use O & playerX use X).
    ❖	Same logic as in a real game (applying all the rules).
    ❖	We need to click a button to start.
    ❖	Reset Game to click Reset Button.
    ❖	Add some winning animation to this game.
    ❖	A little bit responsive because of (CSS - vmin property).
    ❖   Everything is functional…….  (Level : Medium).

# Required ✍️
    ➢  HTML, CSS, JavaScript Knowing about DOM Manipulation. 
    ➢  VS-Code editor or else.
    ➢  We use confetti for completing animation (source:https://confetti.js.org/more.html)
     

# Approach 📈
    ●  Index.html for Basic web page structure.
    ●   Style.css for Applying style (Basic & FlexBox).
    ●  App.js for writing all of the logic (Mostly use DOM & Array).

# Thought-Process:
    1.	Here I need 9 boxes. But in these 9 boxes I use 9 buttons for simplicity. Then I select all of the buttons and addEventListener. Here 2 players if one can mark O so another marks X.

    2.	Store all winning patterns for this game in a 2D array (in the form of indexes). To check when my pattern is true so a person wins.

    3.	Every time check if any winning condition is the same or not.. How ? For these 3 any buttons check their innerText Val and compare all the values are the same. If the same so win. Then the winner shows. Then all the buttons are disabled because the game is over. Just copy the JS code form (source:https://confetti.js.org/more.html) for animation.

    4.	Then Build reset and newGame start button the logic is the same. When playerO marks 1st and all the buttons are clickable and their innerText is empty.

    5.	For handling basic errors. For game draw situations count how many time buttons clicked if 9 times so all the boxes closed but no one won so that time game is drawn.
                                                         

# Thanks for Reading ❤️ 
