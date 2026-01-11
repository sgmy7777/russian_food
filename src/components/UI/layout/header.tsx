'use client';

import { Navbar, NavbarBrand, NavbarContent, NavbarItem, Button } from "@heroui/react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {siteConfig} from "@/сonfig/site.config";
import {layoutConfig} from "@/сonfig/layout.config";
import RegistrationModal from "@/components/UI/modals/registration.modal";
import LoginModal from "@/components/UI/modals/login.modals";
import React from "react";


export const Logo = () => {
    return (
        <div className="relative w-6 h-6">
            <Image
                src="/logo.jpg"
                alt={siteConfig.title}
                fill
                sizes="24px"
                priority
                className="rounded-full object-cover"
            />
        </div>
    );
};

export default function Header() {
    const pathname = usePathname(); // Получаем текущий путь

    const [isRegistrationOpen, setRegistrationOpen] = React.useState(false);
    const [isLoginOpen, setIsLoginOpen] = React.useState(false);

    const getNavItems = () => {
        return siteConfig.navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
                <NavbarItem key={item.href}>
                    <Link
                        href={item.href}
                        className={`px-3 py-1
                  ${isActive ? 'text-primary border-b-2 border-primary' : 'text-foreground'}
                  hover:text-primary hover:border-b-2 hover:border-primary
                  transition-colors duration-200`}
                    >
                        {item.label}
                    </Link>
                </NavbarItem>
            );
        })}



    return (
        <Navbar
            maxWidth="full"
            // className="border-b border-default-100"
            className={`h-[${layoutConfig.headerHeight}]`}
            position="static"
        >
            <NavbarBrand>
                <Link href="/public" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
                    <Logo />
                    <p className="font-bold text-lg text-foreground">{siteConfig.title}</p>
                </Link>
            </NavbarBrand>

            <NavbarContent className="hidden sm:flex gap-6" justify="center">
                {getNavItems()}
            </NavbarContent>

            <NavbarContent justify="end">
                <NavbarItem className="hidden lg:flex">
                    <Button
                        as={Link}
                        color="secondary"
                        href="#"
                        variant="flat"
                        onPress={() => setIsLoginOpen(true)}
                    >
                        Войти
                    </Button>
                </NavbarItem>
                <NavbarItem>
                    <Button
                        as={Link}
                        color="primary"
                        href="#"
                        variant="flat"
                        onPress={() => setRegistrationOpen(true)}
                    >
                        Регистрация
                    </Button>
                </NavbarItem>
            </NavbarContent>

            <RegistrationModal
                isOpen={isRegistrationOpen}
                onClose={() => setRegistrationOpen(false)}
            />
            <LoginModal isOpen={isLoginOpen} onClose={() => setIsLoginOpen(false)} />

        </Navbar>
    );
    };