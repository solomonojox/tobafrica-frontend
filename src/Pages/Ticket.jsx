import { useRef } from 'react';

const PrintWindow = () => {
  const printRef = useRef();

  const handlePrint = () => {
    const printContent = printRef.current;
    const newWindow = window.open('', '_blank', 'width=800,height=600');
    newWindow.document.open();
    newWindow.document.write(`
      <!DOCTYPE html>
      <html>
      <head>
        <title>Print</title>
        <style>
          body {
            font-family: Arial, sans-serif;
            margin: 0;
            padding: 20px;
          }
        </style>
      </head>
      <body>
        ${printContent.innerHTML}
      </body>
      </html>
    `);
    newWindow.document.close();
    newWindow.focus();
    newWindow.print();
    newWindow.close();
  };

  return (
    <div>
      <div ref={printRef}>
        <h1>This is the content to print</h1>
        <p>You can customize this section with any data you want to print.</p>
      </div>
      <button onClick={handlePrint}>Print</button>
    </div>
  );
};

export default PrintWindow;
