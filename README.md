# Internship Deliverable Tracker

**Arab Muhammad · Flexisub frontend internship · Week 6, Intro to React**

This single-page React app helps interns track their weekly work. It starts with three sample Week 6 deliverables so you can try the controls immediately.

## Using the tracker

1. Enter a deliverable title and week number, then select **Add deliverable**.
2. Use the checkbox to mark it complete or open. The progress bar and counts update immediately.
3. Select **Edit** to change the title or week, or **Delete** to remove the entry.
4. Switch between **All**, **Open**, and **Complete** to see the relevant entries.
5. Refresh the page to see the same list in that browser. Each browser keeps its own copy.

## What I practised

| Week 6 topic | Where it appears |
| --- | --- |
| JSX | `App.jsx` combines markup and JavaScript expressions to show task titles, counts, and status. |
| Functional components | `App` manages the page and `DeliverableCard` renders each task from the same reusable component. |
| Props | `App` passes a task and its action handlers to `DeliverableCard`, and passes counts to `ProgressSummary`. |
| State | `useState` stores the tasks, the current form values, and the selected filter. |
| Event handlers | The form uses `onSubmit`, the buttons use `onClick`, and the checkbox and fields use `onChange`. |
| Virtual DOM | When a checkbox changes, React renders the next version of the UI and applies the needed changes to the browser DOM, such as the task’s status and the count. |
| Class components | `ProgressSummary` extends React’s `Component` and displays the completion count and progress bar. |
| Lifecycle | The class updates the tab title when it mounts and when the counts change. It restores the original title on unmount. A separate `useEffect` saves tasks to browser storage after task state changes. |
| Fragments | `App` uses a fragment to group the header, main content, and footer without a wrapper element. |

## Run locally

With Node.js and npm installed, open Command Prompt in the project folder and run:

```cmd
npm install
npm run dev
```

Open the local URL printed by Vite. Use `npm run build` to generate the production files in `dist`.

## Deploy

Import the GitHub repository into Vercel using the Vite framework preset. Vercel installs the dependencies and runs the build. Once deployed, add the public site URL near the top of this README.

Learning resources: [React documentation](https://react.dev/learn) and [Scrimba](https://scrimba.com/). Header photography is served by Unsplash.
