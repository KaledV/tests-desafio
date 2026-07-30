import { INestApplication } from "@nestjs/common"
import { Test } from "@nestjs/testing"
import { AppModule } from "../src/app.module"
import request = require('supertest')

describe('Cities API', () => {
    let app: INestApplication

    beforeAll(async () => {
        const moduleRef = await Test.createTestingModule({
            imports: [AppModule]
        }).compile()
        app = moduleRef.createNestApplication()
        await app.init()
    })

    afterAll(async () => {
        await app.close()
    })


    it.each(['Sal', 'vador'])('filtrar cidades cujo nome contenha o texto pesquisado (busca parcial), independente de onde o termo aparece no nome', async (term) => {
        const response = await request(app.getHttpServer()).get(`/v1/cities/${term}`)
        expect(response.status).toBe(200)
        expect(response.body).toContain('Salvador')
    })

    it('filtra cidades ignorando maiúsculas e minúsculas no termo buscado', async () => {
        const response = await request(app.getHttpServer()).get('/v1/cities/sAL')
        expect(response.status).toBe(200)
        expect(response.body).toContain('Salvador')
    })

    it.each(['São', 'Sao'])('filtra cidades que contém acento ignorando acentos no termo buscado', async (term) => {
        const response = await request(app.getHttpServer()).get(`/v1/cities/${term}`)
        expect(response.status).toBe(200)
        expect(response.body).toContain('São Felipe')
    })

    it.each(['0', '-1', '%', 'abc'])('retorna valor limite padrão de resultados quando é passado um valor limite inválido(0,-1,%,abc)', async (limit) => {
        const response = await request(app.getHttpServer()).get(`/v1/cities/a?limit=${limit}`)
        expect(response.status).toBe(200)
        expect(response.body).toHaveLength(10)
    })

    it('retorna valor limite máximo de resultados quando é passado um valor que excede o valor máximo', async () => {
        const response = await request(app.getHttpServer()).get('/v1/cities/a?limit=100')
        expect(response.status).toBe(200)
        expect(response.body).toHaveLength(50)
    })

    it('retorna em ordem alfabética (A-Z), independente de onde o termo buscado aparece no nome.', async () => {
        const response = await request(app.getHttpServer()).get('/v1/cities/ta')
        const expected = [...response.body].sort((first: string, second: string) =>
            first.localeCompare(second, 'pt-BR')
        )
        expect(response.body).toEqual(expected)
    })

    it.each(['', '0', '%'])('trata entradas inválidas (ex.: busca vazia, 0, %) retornando lista vazia, sem erro 500', async (term) => {
        const response = await request(app.getHttpServer()).get(`/v1/cities/${term}`)
            expect(response.status).toBe(200)
            expect(response.body).toEqual([])
    })

})