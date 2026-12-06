# A5

## Authors

Names: Katie Yue

Emails: kyue4@uci.edu

Note: the README template uses the word "app" to mean the "website" OR "mobile app" you build for this project.

## Project Basics

1. What framework(s) did you use?
   React, Vite, Chakra v2

2. How can we run your app? Let us know any packages that need to be installed, what folder to start in, and either what file to open or what command(s) to run.
   Run npm install from study-room-finder folder and npm run dev and open up the provided link at http://localhost:5173/.

3. How long, in hours, did it take you to complete this assignment?
   ~20 hours

4. What online resources did you consult when completing this assignment? List specific URLs, and cite example queries given to any AI tools.
   https://medium.com/@ehuerikenbaba/react-fundamentals-building-your-first-app-with-vite-1925d7a4204c
   https://developer.mozilla.org/en-US/docs/Web/API/URLSearchParams/set
   https://dev.to/linhfishdev/javascript-read-and-build-query-strings-safely-with-urlsearchparams-in-5-minutes-2oam
   https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch
   https://www.youtube.com/watch?v=fkNDJY4VPdg&t=472s
   https://v2.chakra-ui.com/docs/components
   https://www.geeksforgeeks.org/reactjs/handling-error-using-react-usestate-and-useeffect-hooks/
   https://www.geeksforgeeks.org/reactjs/implementation-of-react-memo-and-usememo-in-react/
   https://dev.to/mariokandut/react-hooks-loading-indicator-and-error-handling-1a50
   https://docs.scrimba.com/react/route-params
   https://react.dev/learn/responding-to-events
   https://react.dev/learn/updating-objects-in-state

5. What classmates or other individuals did you consult as part of this assignment? What did you discuss?
   N/A

## Requirements

### Overall

6. How many assignment points do you believe you completed (replace the \*'s with your numbers)?

10/10

- 1/1 Styling
- 1/1 Re-used Component
- 1/1 Multiple pages
- 2/2 Interactivity
- 3/3 Advanced feature
- 1/2 Use of design/ accessibility principle (1 base + 1 bonus)
- 1/2 Overall compelling submission (1 base + 1 bonus)

### Part 1: Styling

7. In a couple of sentences, describe what **styling** you applied to your app to differentiate it from your framework's default components. Make sure to point out your colors, font, and other CSS property.

I used a custom Chakra theme across the website, changing the font family for any body and heading text as well as in specific components (such as the number stepper, drop down select list, etc.) to be Dongle. I changed the background color for the Card components to be #ddf1ff (#c6e7ff on hover) as well as changed <a> tag link colors to be #5f97ff and #7d4eff on hover, to show that they are clickable. I changedthe button colorSchemes to blue from the default gray.

### Part 2: Basic features

In a couple of sentences each, describe your app's ...

8. re-usable components.
   The RoomCards displaying rooms on the search page are a reused custom component. It takes a room prop and displays the room's location, name, image, and max capacity

9. pages.
   The website begins on the search page, where searching/filtering via the modal bring up a list of room cards as the result, and clicking into any of these goes into the RoomPage which displays additional information. We can navigate back to the search screen via a back button on the RoomPage.

10. interactive feature(s).
    Users can search by keyword in the search bar, and/or filter by location, minimum room capacity, and whether the room is tech enhanced through the filter modal. Upon receiving the relevant search results, users can then click into the individual room cards to view the room page with additional information.

### Part 3: Advanced feature

11. What advanced feature did your app implement? In **about a paragraph**, describe the feature, making sure to justify how it meaningfully impacts the user experience.

I implemented calling from Anteater API using parameters specified by filtering through the modal feature. The returned json is then further filtered by keywords (from the search bar input) for the name, location, description, and directions fields. The final filtered rooms are displayed in RoomCard components. Having 2 different filtering options allows users to search more narrowly or widely depending on their preferences, such as finding all relevant rooms at a certain specified location, or finding a much smaller subset of results that fit specific keyword searchs or additional filters.

### Part 4: Design & accessibility

12. In about a paragraph, describe the design or accessibility principle that your app demonstrates, making sure to justify both **WHY that principle mattered** to prioritize for your app specifically, and HOW that principle is demonstrated in your app's functionality.

My components, such as the search Input, filter buttons, etc. have aria labels to aid with screen readers. The font size of the body text is 30px which is above the general accessibility threshold and large enough to read the text clearly. The colors I selected are high contrast, generally keeping black text against a white background, or a light blue background which are easy to read. Additionally, I utilize useState() to track loading state and display a spinner component so users can now that a page is loading and not stuck. The overall design is also responsive by utilizing SimpleGrid, VStack/HStack components from Chakra
