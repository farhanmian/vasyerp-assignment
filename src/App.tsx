import "./App.css";
import { Button } from "./components/ui/button";

function App() {
  return (
    <>
      <h1 className="">Heading 1</h1>
      <h2>Heading 2</h2>
      <h3>Heading 3</h3>
      <h4>Heading 4</h4>
      <h5>Heading 5</h5>
      <h6>Heading 6</h6>
      <p>Paragraph</p>
      <span>Span</span>
      <a href="#">Link</a>
      <ul>
        <li>List item 1</li>
        <li>List item 2</li>
        <li>List item 3</li>
      </ul>
      <ol>
        <li>List item 1</li>
        <li>List item 2</li>
        <li>List item 3</li>
      </ol>
      <dl>
        <dt>Definition term</dt>
        <dd>Definition description</dd>
      </dl>

      <div className="mt-5 flex gap-x-3">
        <Button variant="default">Button Default</Button>
        <Button variant="destructive">Button Destructive</Button>
        <Button variant="ghost">Button Ghost</Button>
        <Button variant="link">Button Link</Button>
        <Button variant="outline">Button Outline</Button>
        <Button variant="secondary">Button Secondary</Button>
      </div>
    </>
  );
}

export default App;
