const express = require('express')
const router = express.Router()
const controller = require('../controller/profileController')

router.get('/', controller.getGeneralInfo)
router.get('/:id', controller.getInfo)
router.get('/:id/avatar', controller.getAvatar)
router.get('/:id/summary', (req, res) => controller.getSecificInfo(req, res, 'summary'))
router.get('/:id/education', (req, res) => controller.getSecificInfo(req, res, 'education'))
router.get('/:id/experience', (req, res) => controller.getSecificInfo(req, res, 'experience'))
router.get('/:id/language', (req, res) => controller.getSecificInfo(req, res, 'language'))
router.get('/:id/skills', (req, res) => controller.getSecificInfo(req, res, 'skills'))

module.exports = router