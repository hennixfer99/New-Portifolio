import html from "../imgs/html.png";
import js from "../imgs/js.png";
import css from "../imgs/css.png";
import git from "../imgs/git.png";
import react from "../imgs/react.png";
import ts from "../imgs/ts.png";
import figma from "../imgs/figma.png";
import beekeeper from "../imgs/beekeeper.png";
import node from "../imgs/nodejs.png";
import python from "../imgs/python.png";
import express from "../imgs/express.png";
import sql from "../imgs/sql.png";
import angularjs from "../imgs/angularjs.png";
import azure from "../imgs/azure.png";
import apiRest from "../imgs/apiRest.png";
import nextjs from "../imgs/nextjs.svg";
import postgresql from "../imgs/postgressql.png";
import linux from "../imgs/linux.png";

// Ordem = ordem em que aparecem na página "Sobre"
const technologies = [
    { name: "TypeScript", img: ts, link: "https://www.typescriptlang.org/docs/" },
    { name: "JavaScript", img: js, link: "https://developer.mozilla.org/docs/Web/JavaScript" },
    { name: "React", img: react, link: "https://react.dev/learn" },
    { name: "Next.js", img: nextjs, link: "https://nextjs.org/docs" },
    { name: "Node.js", img: node, link: "https://nodejs.org/docs/latest/api/" },
    { name: "Express", img: express, link: "https://expressjs.com/" },
    { name: "Python", img: python, link: "https://docs.python.org/3/" },
    { name: "API REST", img: apiRest, link: "https://developer.mozilla.org/docs/Glossary/REST" },
    { name: "PostgreSQL", img: postgresql, link: "https://www.postgresql.org/docs/" },
    { name: "SQL", img: sql, link: "https://www.w3schools.com/sql/" },
    { name: "AngularJS", img: angularjs, link: "https://docs.angularjs.org/guide" },
    { name: "HTML", img: html, link: "https://developer.mozilla.org/docs/Web/HTML" },
    { name: "CSS", img: css, link: "https://developer.mozilla.org/docs/Web/CSS" },
    { name: "Git", img: git, link: "https://git-scm.com/docs/git" },
    { name: "Azure DevOps", img: azure, link: "https://learn.microsoft.com/azure/devops/" },
    { name: "Linux", img: linux, link: "https://docs.kernel.org/" },
    { name: "Figma", img: figma, link: "https://help.figma.com/" },
    { name: "Beekeeper Studio", img: beekeeper, link: "https://docs.beekeeperstudio.io/" },
];

export default technologies;
