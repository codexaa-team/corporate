// First, install the required package:
// npm install react-markdown

import ReactMarkdown from "react-markdown";

const MarkdownContent = ({ markdownContent }: { markdownContent: string }) => {
  return (
    <div className="max-w-4xl mx-auto p-6">
      <ReactMarkdown
        components={{
          h1: ({ children }) => (
            <h1 className="text-3xl font-bold mb-6 mt-8 first:mt-0 text-gray-900">
              {children}
            </h1>
          ),
          h2: ({ children }) => (
            <h2 className="text-2xl font-semibold mb-4 mt-6 text-gray-800">
              {children}
            </h2>
          ),
          p: ({ children }) => (
            <p className="mb-4 leading-relaxed text-gray-700">{children}</p>
          ),
          ul: ({ children }) => (
            <ul className="mb-6 pl-6 space-y-2">{children}</ul>
          ),
          li: ({ children }) => (
            <li className="list-disc text-gray-700">{children}</li>
          ),
          hr: () => <hr className="my-8 border-gray-300" />,
          strong: ({ children }) => (
            <strong className="font-semibold text-gray-900">{children}</strong>
          ),
        }}
      >
        {markdownContent}
      </ReactMarkdown>
    </div>
  );
};

export default MarkdownContent;
