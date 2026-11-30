class Notification {
    send(): void {
        console.log("Sending notification");
    }
}

class EmailNotification extends Notification {
    send(): void {
        console.log("Sending Email Notification");
    }
}

class SMSNotification extends Notification {
    send(): void {
        console.log("Sending SMS Notification");
    }
}

const email = new EmailNotification();
email.send();

const sms = new SMSNotification();
sms.send();