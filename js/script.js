function calculate() {

  let regCount, vipCount, stuCount;
  let regPrice = 12.50, vipPrice = 25.0, stuPrice = 9.0;

  regCount = prompt("Enter Number of Regular Tickets: ");
  vipCount = prompt("Enter Number of VIP Tickets: ");
  stuCount = prompt("Enter Number of Student Tickets: ");
  let tableCt = '<table>
                  <thread>
                    <tr> 
                        <td colSpan={2}> Info </td>
                    </tr>
                    </thread>
                    <tbody>'

  if(!(Number.isFinite(regCount) && Number.isFinite(vipCountCount) && Number.isFinite(stuCount))){
    tableCt += '
    <tr><td> REG Ticket </td><td> x ${regCount}x${regPrice}.toFixed(2) </tr>'

  }else{
    document.getElementById("recptID").innerHTML='<h2> Invalid Inputs, Try Again </h2>'
  }
}