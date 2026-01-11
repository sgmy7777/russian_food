// registration.form.tsx
'use client';

import {Form} from "@heroui/form";
import {Input} from "@heroui/input";
import React, {useState} from "react";
import {Button} from "@heroui/react";

interface IProps {
    onClose: () => void;
}

const RegistrationForm = ({ onClose } : IProps) => {
    const [formData, setFormData] = useState({
        email: '',
        password: '',
        confirmPassword: '',
    })

    const validateEmail = (email: string) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        // Дополнительная проверка паролей
        if (formData.password !== formData.confirmPassword) {
            alert("Пароли не совпадают!");
            return;
        }

        console.log("Form submitted", formData);
        onClose();
    }

    return (
        <Form className="w-full" onSubmit={handleSubmit}>
            <Input
                aria-label="Email"
                isRequired
                name="email"
                placeholder="Введите Email"
                type="email"
                value={formData.email}
                classNames={{
                    inputWrapper: "bg-default-100",
                    input: "text-sm focus:outline-none"
                }}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                validate={(value) => {
                    if (!value) return "Email обязателен";
                    if (!validateEmail(value)) return "Некорректный Email";
                    return null;
                }}
            />
            <Input
                isRequired
                name="password"
                placeholder="Введите пароль"
                type="password"
                value={formData.password}
                classNames={{
                    inputWrapper: "bg-default-100",
                    input: "text-sm focus:outline-none"
                }}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                validate={(value) => {
                    if (!value) return "Пароль обязателен";
                    if (value.length < 6) return "Пароль должен быть не меньше 6 символов";
                    return null;
                }}
            />
            <Input
                isRequired
                name="confirmPassword"
                type="password"
                placeholder="Подтвердите пароль"
                value={formData.confirmPassword}
                classNames={{
                    inputWrapper: "bg-default-100",
                    input: "text-sm focus:outline-none"
                }}
                onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                validate={(value) => {
                    if (!value) return "Подтверждение пароля обязательно";
                    // Упростим валидацию, чтобы избежать проблем
                    if (value !== formData.password) {
                        return "Пароли не совпадают";
                    }
                    return null;
                }}
            />

            <div className="flex w-[100%] gap-4 items-center pt-8 justify-end">
                <Button variant="light" onPress={onClose} type="button">
                    Отмена
                </Button>
                <Button color="primary" type="submit">
                    Зарегистрироваться
                </Button>
            </div>
        </Form>
    )
}

export default RegistrationForm;