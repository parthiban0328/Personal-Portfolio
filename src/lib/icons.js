// Maps the iconKey strings in data files to react-icons components.
import { FaJava, FaReact, FaGithub, FaDatabase, FaCubes, FaMicrochip, FaLayerGroup, FaProjectDiagram, FaNetworkWired, FaCode, FaMedal, FaGraduationCap, FaTools, FaLinkedin, FaEnvelope } from 'react-icons/fa'
import { SiPython, SiJavascript, SiSpringboot, SiMysql, SiGit, SiPostman, SiLeetcode } from 'react-icons/si'
import { VscVscode } from 'react-icons/vsc'

export const icons = {
  java: FaJava, python: SiPython, js: SiJavascript, sql: FaDatabase,
  spring: SiSpringboot, react: FaReact, api: FaNetworkWired,
  mysql: SiMysql, git: SiGit, github: FaGithub, postman: SiPostman, vscode: VscVscode,
  dsa: FaProjectDiagram, oop: FaCubes, dbms: FaDatabase, os: FaMicrochip, mvc: FaLayerGroup,
  code: FaCode, badge: FaMedal, grad: FaGraduationCap, build: FaTools,
  linkedin: FaLinkedin, leetcode: SiLeetcode, email: FaEnvelope,
}
