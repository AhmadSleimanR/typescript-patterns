interface Notification_{
    send(message: string): void;
}

class EmailNotification_ implements Notification_{
    send(message: string){
        console.log(message);
    }
}

class SMSNotification_ implements Notification_{
    send(message: string){
        console.log(message);
    }
}

class Notification_Factory {
    static createNotification(type: string): Notification_{
        if(type === "email"){
            return new EmailNotification_();
        }else{
            return new SMSNotification_();
        }
    }
}