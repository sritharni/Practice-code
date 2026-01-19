// class Logger{
//     constructor(){
//         this.map = new Map();
//     }

//     shouldPrintMessage(timestamp, message){
//         if(!this.map.has(message) || timestamp - this.map.get(message) >= 10){
//             this.map.set(message,timestamp);
//             return true;
//         }
//         return false;
//     }
// }

// let logger = new Logger();

// console.log(logger.shouldPrintMessage(1,"foo"));
// console.log(logger.shouldPrintMessage(2,"bar"));
// console.log(logger.shouldPrintMessage(3,"foo"));
// console.log(logger.shouldPrintMessage(11,"foo"));





// class Simple{
//     constructor(threshold){
//         this.count = 0;
//         this.arr = [];
//         this.threshold = threshold;
//     }

//     addEvent(eventId){
//         if(this.count+1 <= this.threshold){
//             this.arr.push(eventId)
//             this.count++;
//             return true;
//         }else{
//             return false;
//         }
//     }
// }
// let simple1 = new Simple(3);

// console.log(simple1.addEvent("event1"));
// console.log(simple1.addEvent("event2"));
// console.log(simple1.addEvent("event3"));
// console.log(simple1.addEvent("event4"));
// console.log(simple1.addEvent("event5"));


