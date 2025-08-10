package com.example.demo.service;

import com.example.demo.model.Users;
import com.example.demo.repo.UserRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.RequestBody;

import java.util.List;
import java.util.Optional;

@Service
public class UserService {


    @Autowired
    private UserRepo userRepo;

    public String register(Users user) {
        if(userRepo.findByName(user.getName()).isPresent()){
            return "USER ALREADY EXISTS";
        }
        else userRepo.save(user);
        return "SUCCESS";
    }

    public List<Users> getAllUsers() {
        return userRepo.findAll();
    }

    public String login(Users user) {
        Optional<Users> optionalUser = userRepo.findByName(user.getName());
        if(optionalUser.isEmpty()){
            return "USER NOT EXISTS";
        }

        if(optionalUser.get().getPassword().equals(user.getPassword())){
            return "SUCCESS";
        }
        else return "WRONG PASSWORD";

    }
}

