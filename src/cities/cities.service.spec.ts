import { CitiesService } from "./cities.service"

describe('Cities Service', () => {
    let service: CitiesService

    beforeEach(() => {
        service = new CitiesService()
    })

    it('filtrar cidades cujo nome contenha o texto pesquisado (busca parcial), independente de onde o termo aparece no nome', () => {
        expect(service.search('Sal','vador')).toContain('Salvador')
    })

    it('filtra cidades ignorando maiúsculas e minúsculas no termo buscado', () => {
        expect(service.search('sAL')).toContain('Salvador')
    })

    it.each(['Sao','São'])('filtra cidades que contém acento ignorando acentos no termo buscado', (term) => {
            expect(service.search(term)).toContain('São Felipe')
    })

    it.each(['0','-1','abc','%'])('retorna valor limite padrão de resultados quando é passado um valor limite inválido(0,-1,abc,%)', (limit) =>{
         expect(service.search('a',limit)).toHaveLength(10)

    })

    it('retorna valor limite máximo de resultados quando é passado um valor que excede o valor máximo', () => {
         expect(service.search('a','100')).toHaveLength(50)
    })

    it('retorna em ordem alfabética (A-Z), independente de onde o termo buscado aparece no nome.', () => {
        const result = service.search('ta')
        const expected = [...result].sort((first,second) =>
        first.localeCompare(second,'pt-BR')
        )
        expect(result).toEqual(expected)
    })

    it.each(['','0','%'])('trata entradas inválidas (ex.: busca vazia, 0, %) retornando lista vazia, sem erro 50', (term) =>{
            expect(service.search(term)).toEqual([])
    })

})