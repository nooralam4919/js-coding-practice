class User {
    constructor(email, password){
        this.email = email;
        this.password = password
    }

    get email(){           // getting the value from the new object;
        return this._email.toUpperCase()
    }
    set email(value){   //setting the value which is coming form get();
        this._email = value
    }

    get password(){                             
        return `${this._password}hitesh`
    }

    set password(value){
        this._password = value
    }
}

const hitesh = new User("h@hitesh.ai", "abc")
console.log(hitesh.email);